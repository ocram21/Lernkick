import {test,expect} from './appTest';
import {readFileSync} from 'node:fs';
const data:typeof import('../src/content/tafelwerk/math-lessons.json')=JSON.parse(readFileSync(new URL('../src/content/tafelwerk/math-lessons.json',import.meta.url),'utf8'));
for(const viewport of [{width:320,height:568},{width:390,height:844},{width:844,height:390}])test(`Prüfungstafeln: vollständiger Rechenweg auf einer Ansicht ${viewport.width}`,async({page})=>{
 test.setTimeout(120000);await page.setViewportSize(viewport);await page.goto('/');await page.getByRole('button',{name:'Tafelwerk',exact:true}).click();
 for(const category of data.categories){const lessons=data.lessons.filter(l=>l.category===category.id&&l.steps[0].visual.type==='exam-steps');if(!lessons.length)continue;await page.getByRole('button',{name:category.title,exact:true}).click();
  for(const lesson of lessons){await page.locator(`[data-lesson="${lesson.id}"]`).click();await expect(page.locator('.tafelwerk-step-count,.tafelwerk-step-controls')).toHaveCount(0);const board=page.locator('.tafelwerk-board-body'),detail=page.locator('.tafelwerk-detail');const size=await board.evaluate(e=>({h:e.clientHeight,sh:e.scrollHeight,w:e.clientWidth,sw:e.scrollWidth}));expect(size.sh,lesson.id+' Höhe').toBeLessThanOrEqual(size.h+1);expect(size.sw,lesson.id+' Breite').toBeLessThanOrEqual(size.w+1);expect(await detail.evaluate(e=>e.scrollHeight<=e.clientHeight+1),lesson.id+' Erklärung').toBe(true);await expect(page.locator('.tafelwerk-explanation')).toBeInViewport();if(['prozent-grundwert','zylinder','kreisdiagramm'].includes(lesson.id))await page.screenshot({path:`test-results/pruefung-${lesson.id}-${viewport.width}.png`});await page.getByRole('button',{name:'Mathematik',exact:true}).click();}
 }
});
test('Jede Mathe-Erklärung besteht aus genau einer Tafel',()=>{for(const lesson of data.lessons)expect(lesson.steps,lesson.id).toHaveLength(1);});
test('Baumdiagramm zeigt beide Münzwürfe und alle vier Ergebnisse',async({page})=>{
 await page.setViewportSize({width:320,height:568});await page.goto('/');await page.getByRole('button',{name:'Tafelwerk',exact:true}).click();await page.getByRole('button',{name:'Daten & Kombinationen',exact:true}).click();await page.locator('[data-lesson="baumdiagramm"]').click();
 const chart=page.locator('.tafelwerk-visual svg');await expect(chart).toBeVisible();await expect(chart).toHaveAttribute('aria-label',/zwei unabhängige Münzwürfe/);for(const result of ['K · K','K · Z','Z · K','Z · Z'])await expect(chart.getByText(result,{exact:true})).toBeVisible();await page.screenshot({path:'test-results/baumdiagramm-320.png'});
});

for(const viewport of [{width:320,height:568},{width:390,height:844},{width:844,height:390}])test(`Brüche im Rechenweg mit waagerechtem Strich ${viewport.width}`,async({page})=>{
 await page.setViewportSize(viewport);await page.goto('/');await page.getByRole('button',{name:'Tafelwerk',exact:true}).click();await page.getByRole('button',{name:'Brüche',exact:true}).click();
 for(const [id,count] of [['bruch-dividieren',5],['bruchteil-von-groesse',1],['zahlen-ordnen',2],['gegenereignis',3]] as const){
  const lesson=data.lessons.find(item=>item.id===id)!;if(id!=='bruch-dividieren'&&id!=='bruchteil-von-groesse'){await page.getByRole('button',{name:data.categories.find(c=>c.id===lesson.category)!.title,exact:true}).click();}
  await page.locator(`[data-lesson="${id}"]`).click();const board=page.locator('.tafelwerk-board-body'),fractions=board.locator('.fraction');await expect(fractions).toHaveCount(count);for(const fraction of await fractions.all()){const top=fraction.locator('.top');expect(await top.evaluate(el=>parseFloat(getComputedStyle(el).borderBottomWidth))).toBeGreaterThan(0);expect(await fraction.evaluate(el=>{const a=el.querySelector('.top')!.getBoundingClientRect(),b=el.querySelector('.bottom')!.getBoundingClientRect();return b.top>=a.bottom-1})).toBe(true);}const size=await board.evaluate(el=>({h:el.clientHeight,sh:el.scrollHeight,w:el.clientWidth,sw:el.scrollWidth}));expect(size.sh,id).toBeLessThanOrEqual(size.h+1);expect(size.sw,id).toBeLessThanOrEqual(size.w+1);await page.getByRole('button',{name:'Mathematik',exact:true}).click();if(id==='bruch-dividieren')await page.getByRole('button',{name:'Brüche',exact:true}).click();
 }
});
