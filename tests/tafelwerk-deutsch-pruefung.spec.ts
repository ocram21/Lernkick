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
