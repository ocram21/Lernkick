import {test,expect} from './appTest';
import {matchingSubjectBoards} from '../src/content/tafeln/sachfaecher';
for(const viewport of [{width:320,height:568},{width:390,height:844},{width:844,height:390}])test(`Zuordnung in Sachfächern ${viewport.width}`,async({page})=>{
 await page.setViewportSize(viewport);await page.goto('/');await page.getByRole('button',{name:'Tafelwerk',exact:true}).click();
 for(const board of Object.values(matchingSubjectBoards)){
  await page.getByRole('button',{name:board.subject==='Geographie'?'Geographie':'Sozialkunde',exact:true}).click();
  const before=await page.locator('.tafelwerk-subject-grid button').evaluateAll(nodes=>nodes.map(n=>{const r=n.getBoundingClientRect();return [r.x,r.y,r.width,r.height]}));
  await page.locator(`[data-lesson="${board.id}"]`).click();
  expect(await page.locator('.tafelwerk-subject-grid button').evaluateAll(nodes=>nodes.map(n=>{const r=n.getBoundingClientRect();return [r.x,r.y,r.width,r.height]}))).toEqual(before);
  await expect(page.locator('.bio-term-grid button')).toHaveCount(board.points.length);
  await expect(page.locator('.bio-image img')).toHaveJSProperty('naturalWidth',800);
  const metrics=await page.locator('.bio-eye-reference').evaluate(el=>({h:el.clientHeight,s:el.scrollHeight,terms:[...el.querySelectorAll('.bio-term-grid button')].map(b=>({h:b.clientHeight,s:b.scrollHeight}))}));
  expect(metrics.s,board.id).toBeLessThanOrEqual(metrics.h+1);for(const term of metrics.terms)expect(term.s,board.id).toBeLessThanOrEqual(term.h+1);
  const [first,second]=board.points;const term=page.getByRole('button',{name:first.name,exact:true});await term.click();await page.locator(`[data-point="${second.id}"]`).press('Enter');await expect(term).toHaveClass(/wrong/);await page.locator(`[data-point="${first.id}"]`).press('Enter');await expect(term).toBeDisabled();
  await page.locator(`[data-point="${second.id}"]`).press('Enter');await page.getByRole('button',{name:second.name,exact:true}).click();await expect(page.locator(`[data-point="${second.id}"]`)).toBeDisabled();
 }
});
test('Sachfachabbildungen bleiben offline verfügbar',async({page,context})=>{await page.goto('/');await page.getByRole('button',{name:'Tafelwerk',exact:true}).click();await page.getByRole('button',{name:'Geographie',exact:true}).click();await page.locator('[data-lesson="geo-wasser"]').click();await page.evaluate(()=>navigator.serviceWorker.ready);await context.setOffline(true);await page.reload();await page.getByRole('button',{name:'Tafelwerk',exact:true}).click();await page.getByRole('button',{name:'Geographie',exact:true}).click();await page.locator('[data-lesson="geo-platten"]').click();await expect(page.locator('.bio-image img')).toHaveJSProperty('naturalWidth',800);});

test('Sozialkunde zeigt die ursprünglichen Tafeln',async({page})=>{await page.goto('/');await page.getByRole('button',{name:'Tafelwerk',exact:true}).click();await page.getByRole('button',{name:'Sozialkunde',exact:true}).click();for(const id of ['soc-gewalten','soc-sozialversicherung']){await page.locator(`[data-lesson="${id}"]`).click();await expect(page.locator('.subject-diagram')).toBeVisible();await expect(page.locator('.bio-term-grid')).toHaveCount(0);await page.getByRole('button',{name:'Sozialkunde',exact:true}).click();}});
