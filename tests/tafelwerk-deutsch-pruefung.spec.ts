import {test,expect} from './appTest';
import {germanCategories,germanLessons} from '../src/content/tafelwerk/german-lessons';
for(const viewport of [{width:320,height:568},{width:390,height:844},{width:844,height:390}])test(`Deutschprüfungstafeln auf einer Ansicht ${viewport.width}`,async({page})=>{
 test.setTimeout(120000);await page.setViewportSize(viewport);await page.goto('/');await page.getByRole('button',{name:'Tafelwerk',exact:true}).click();await page.getByRole('button',{name:'Deutsch',exact:true}).click();
 for(const category of germanCategories){await page.getByRole('button',{name:category.title,exact:true}).click();
  for(const lesson of germanLessons.filter(l=>l.category===category.id&&Number(l.id.slice(4))>=7)){
   await page.locator(`[data-lesson="${lesson.id}"]`).click();const sheet=page.locator('.deutsch-reference-page');
   expect(await sheet.evaluate(e=>e.scrollWidth<=e.clientWidth+1),lesson.id+' Breite').toBe(true);
   if(viewport.height>500)expect(await sheet.evaluate(e=>e.scrollHeight<=e.clientHeight+1),lesson.id+' Höhe').toBe(true);
   await sheet.locator('.deutsch-reference-item').last().scrollIntoViewIfNeeded();
   await expect(sheet.locator('.deutsch-reference-item').last()).toBeVisible();
   await expect(sheet.locator('h1')).toBeVisible();
   if(lesson.id==='DEU-17')await page.screenshot({path:`test-results/deutsch-stellungnahme-${viewport.width}.png`});
   await page.getByRole('button',{name:'Deutsch',exact:true}).click();
  }
 }
});
test('Lokale Kreideschrift nur auf den Tafeln und mit Umlauten',async({page})=>{await page.goto('/');await page.getByRole('button',{name:'Tafelwerk',exact:true}).click();await page.getByRole('button',{name:'Deutsch',exact:true}).click();const nav=page.getByRole('button',{name:'Deutsch',exact:true});expect(await nav.evaluate(el=>getComputedStyle(el).fontFamily)).not.toContain('LernkickCaveat');await page.locator('[data-lesson="DEU-01"]').click();await expect(page.locator('.deutsch-reference-page')).toHaveCSS('background-image','none');expect(await page.locator('.deutsch-sheet-head h1').evaluate(el=>getComputedStyle(el).fontFamily)).not.toContain('LernkickCaveat');expect(await page.locator('.deutsch-reference-page').evaluate(el=>{const list=el.querySelector('.deutsch-reference-list')!;return Math.abs(el.getBoundingClientRect().bottom-list.getBoundingClientRect().bottom)})).toBeLessThan(12);const example=page.locator('.deutsch-reference-example').first();expect(await example.evaluate(el=>getComputedStyle(el).fontFamily)).toContain('LernkickCaveat');await page.evaluate(()=>document.fonts.ready);expect(await page.evaluate(()=>document.fonts.check('700 18px LernkickCaveat','ÄÖÜäöüß 0123456789'))).toBe(true);await page.getByRole('button',{name:'Mathematik',exact:true}).click();await page.locator('[data-lesson="vorzeichen"]').click();expect(await page.locator('.tafelwerk-detail').evaluate(el=>{const board=el.querySelector('.tafelwerk-board')!;return Math.abs(board.getBoundingClientRect().height-parseFloat(getComputedStyle(el).gridTemplateRows))})).toBeLessThan(2);expect(await page.locator('.tafelwerk-board-head h1').evaluate(el=>getComputedStyle(el).fontFamily)).not.toContain('LernkickCaveat');expect(await page.locator('.sign-rule-group h2').first().evaluate(el=>getComputedStyle(el).fontFamily)).not.toContain('LernkickCaveat');});
