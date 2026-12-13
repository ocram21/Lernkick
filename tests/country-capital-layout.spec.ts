import {test,expect} from './appTest';
import {emptyData} from '../src/lib/schema';
import {readFileSync} from 'node:fs';
const states=JSON.parse(readFileSync(new URL('../src/maps/germany.json',import.meta.url),'utf8')).states as {id:string}[];
for(const design of ['klassik','pink','aluminium'] as const)test(`Hauptstädte: offene und zugeordnete Felder bleiben lesbar ${design}`,async({page})=>{
 await page.setViewportSize({width:320,height:568});await page.goto('/');await expect(page.locator('.calculator-grid')).toBeVisible();
 const d=emptyData();d.settings.design=design;d.activities.germany.session={round:'capitals',order:states.map(s=>s.id),placed:['01']};
 await page.evaluate(value=>new Promise<void>(resolve=>{const r=indexedDB.open('lernkick',1);r.onsuccess=()=>{const t=r.result.transaction('user','readwrite');t.objectStore('user').put(value,'data');t.oncomplete=()=>resolve();};}),d);await page.reload();await page.getByRole('button',{name:/^Deutschlandquiz,/}).click();
 const rows=page.locator('.capital-row');await expect(rows).toHaveCount(16);await expect(page.locator('.capital-target.placed')).toHaveText('Kiel');
 const results=await rows.evaluateAll(els=>els.map(row=>{const label=row.querySelector('strong')!,button=row.querySelector('button')!,text=[...button.childNodes].find(n=>n.nodeType===Node.TEXT_NODE),range=document.createRange();if(text)range.selectNodeContents(text);const a=label.getBoundingClientRect(),b=range.getBoundingClientRect();return {name:label.textContent,overlap:a.bottom>b.top+1,fg:getComputedStyle(label).color,bg:getComputedStyle(button).backgroundColor};}));
 expect(results.filter(x=>x.overlap)).toEqual([]);
 const contrasts=await page.evaluate(values=>{const ctx=document.createElement('canvas').getContext('2d')!;const lum=(color:string)=>{ctx.fillStyle=color;ctx.fillRect(0,0,1,1);const c=[...ctx.getImageData(0,0,1,1).data].slice(0,3).map(v=>{v/=255;return v<=.04045?v/12.92:((v+.055)/1.055)**2.4;});return c[0]*.2126+c[1]*.7152+c[2]*.0722;};return values.map(({fg,bg})=>{const a=lum(fg),b=lum(bg);return (Math.max(a,b)+.05)/(Math.min(a,b)+.05);});},results);for(const ratio of contrasts)expect(ratio).toBeGreaterThanOrEqual(4.5);
 expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth&&document.documentElement.scrollHeight<=innerHeight+1)).toBe(true);await page.screenshot({path:`test-results/capital-polish-${design}.png`});
});
