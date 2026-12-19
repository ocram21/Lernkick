import {test,expect} from './appTest';
import {biologyBoards} from '../src/content/tafeln/biology';
for(const viewport of [{width:320,height:568},{width:844,height:390}]) test(`Alle Biologietafeln ${viewport.width}x${viewport.height}`,async({page})=>{
 test.setTimeout(120000);await page.setViewportSize(viewport);await page.goto('/');await page.getByRole('button',{name:'Tafelwerk',exact:true}).click();await page.getByRole('button',{name:'Biologie',exact:true}).click();await page.locator('[data-lesson="bio-auge"]').click();
 for(const [id,board] of Object.entries(biologyBoards)){
  await page.getByRole('button',{name:'Biologie',exact:true}).click();await page.locator(`[data-lesson="${id}"]`).click();
  await expect(page.locator('.bio-term-grid button')).toHaveCount(board.points.length);
  const metrics=await page.locator('.bio-eye-reference').evaluate(el=>({h:el.clientHeight,s:el.scrollHeight,terms:[...el.querySelectorAll('.bio-term-grid button')].map(b=>({h:b.clientHeight,s:b.scrollHeight}))}));
  expect(metrics.s,id).toBeLessThanOrEqual(metrics.h+1);for(const term of metrics.terms)expect(term.s,id).toBeLessThanOrEqual(term.h+1);
  const image=await page.locator('.bio-image').boundingBox(),nav=await page.locator('.bottom-nav').boundingBox();expect(image!.width,id).toBeGreaterThan(60);expect(image!.y+image!.height,id).toBeLessThanOrEqual(nav!.y+1);
 }
});
test('Sehvorgang und Offline-Nutzung bleiben verfügbar',async({page,context})=>{await page.goto('/');await page.getByRole('button',{name:'Tafelwerk',exact:true}).click();await page.getByRole('button',{name:'Biologie',exact:true}).click();await page.locator('[data-lesson="bio-auge"]').click();await page.emulateMedia({reducedMotion:'reduce'});await page.getByRole('button',{name:'Biologie',exact:true}).click();await page.locator('[data-lesson="bio-sehvorgang"]').click();await page.getByRole('button',{name:'Start',exact:true}).click();expect(await page.locator('.vision-light').evaluate(el=>getComputedStyle(el).animationName)).toBe('none');await page.getByRole('button',{name:'Pause',exact:true}).click();await expect(page.locator('.vision-rays')).not.toHaveClass(/playing/);await page.evaluate(()=>navigator.serviceWorker.ready);await context.setOffline(true);await page.reload();await page.getByRole('button',{name:'Tafelwerk',exact:true}).click();await page.getByRole('button',{name:'Biologie',exact:true}).click();await page.locator('[data-lesson="bio-auge"]').click();await expect(page.locator('.bio-image img')).toHaveJSProperty('naturalWidth',800);});
