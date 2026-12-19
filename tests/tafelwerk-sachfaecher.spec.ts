import {matchingSubjectBoards} from '../src/content/tafeln/sachfaecher';
import {test,expect} from './appTest';
import {subjectDiagrams} from '../src/content/tafelwerk/subject-diagrams';
import {biologyBoards} from '../src/content/tafeln/biology';
for(const viewport of [{width:320,height:568},{width:390,height:844},{width:844,height:390}])test(`Sachfachtafeln sind lesbar und erreichbar ${viewport.width}`,async({page})=>{
 test.setTimeout(120000);await page.setViewportSize(viewport);await page.goto('/');await page.getByRole('button',{name:'Tafelwerk',exact:true}).click();
 for(const subject of ['Biologie','Geographie','Sozialkunde'] as const){
  await page.getByRole('button',{name:subject,exact:true}).click();const lessons=subjectDiagrams.filter(d=>d.subject===subject);await expect(page.locator('.subject-topic-grid button')).toHaveCount(lessons.length+(subject==='Biologie'?1:0));if(subject==='Biologie')await expect(page.locator('[data-lesson="bio-sehvorgang"]')).toBeVisible();
  for(const lesson of lessons){await page.locator(`[data-lesson="${lesson.id}"]`).click();await expect(page.locator('.subject-reference-page h1')).toHaveText(lesson.title);await expect(page.locator('.subject-reference-page h1')).toBeFocused();
   if(biologyBoards[lesson.id]||matchingSubjectBoards[lesson.id]){await expect(page.locator('.bio-image img')).toBeVisible();await expect(page.locator('.bio-hotspot')).toHaveCount((biologyBoards[lesson.id]??matchingSubjectBoards[lesson.id]).points.length);}else{const svg=page.locator('.subject-diagram');await expect(svg).toHaveAttribute('role','img');
   const clipped=await svg.locator('text').evaluateAll(nodes=>nodes.map(e=>{const b=e.getBoundingClientRect(),outer=e.closest('.subject-diagram')!.getBoundingClientRect();return {text:e.textContent,x:b.left-outer.left,y:b.top-outer.top,right:b.right-outer.right,bottom:b.bottom-outer.bottom};}).filter(b=>b.x < -1||b.y < -1||b.right>1||b.bottom>1));expect(clipped,lesson.id).toEqual([]);}
   expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1)).toBe(true);
   if(['bio-auge','bio-ohr','bio-verdauung','bio-zelle','bio-menschenzelle','soc-landtag','soc-bundestag','geo-wasser','geo-deutschland','bio-atmung','bio-mikroskop','bio-bewegung'].includes(lesson.id))await page.screenshot({path:`test-results/${lesson.id}-${viewport.width}.png`});
   await page.getByRole('button',{name:subject,exact:true}).click();await expect(page.locator(`[data-lesson="${lesson.id}"]`)).toBeFocused();
  }
 }
});
test('Sachfachtafeln bleiben offline erreichbar',async({page,context})=>{
 await page.goto('/');await page.getByRole('button',{name:'Tafelwerk',exact:true}).click();await page.getByRole('button',{name:'Biologie',exact:true}).click();await page.locator('[data-lesson="bio-auge"]').click();await page.evaluate(()=>navigator.serviceWorker.ready);await context.setOffline(true);await page.reload();await page.getByRole('button',{name:'Tafelwerk',exact:true}).click();await page.getByRole('button',{name:'Biologie',exact:true}).click();await page.locator('[data-lesson="bio-auge"]').click();await expect(page.locator('.bio-image img')).toBeVisible();await expect(page.locator('.bio-image img')).toHaveJSProperty('naturalWidth',800);await page.getByRole('button',{name:'Geographie',exact:true}).click();await page.locator('[data-lesson="geo-deutschland"]').click();await expect(page.locator('.subject-state-list li')).toHaveCount(16);await expect(page.locator('.subject-diagram')).toBeVisible();await context.setOffline(false);
});
