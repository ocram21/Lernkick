import {test,expect} from './appTest';
import {subjectDiagrams} from '../src/content/tafelwerk/subject-diagrams';
for(const viewport of [{width:320,height:568},{width:390,height:844},{width:844,height:390}])test(`Sachfachtafeln sind lesbar und erreichbar ${viewport.width}`,async({page})=>{
 test.setTimeout(120000);await page.setViewportSize(viewport);await page.goto('/');await page.getByRole('button',{name:'Tafelwerk',exact:true}).click();
 for(const subject of ['Biologie','Geographie','Sozialkunde'] as const){
  await page.getByRole('button',{name:subject,exact:true}).click();const lessons=subjectDiagrams.filter(d=>d.subject===subject);await expect(page.locator('.subject-topic-grid button')).toHaveCount(lessons.length);
  for(const lesson of lessons){await page.locator(`[data-lesson="${lesson.id}"]`).click();await expect(page.locator('.subject-reference-page h1')).toHaveText(lesson.title);await expect(page.locator('.subject-reference-page h1')).toBeFocused();
   const svg=page.locator('.subject-diagram');await expect(svg).toHaveAttribute('role','img');
   const clipped=await svg.locator('text').evaluateAll(nodes=>nodes.map(e=>{const b=(e as SVGGraphicsElement).getBBox();return {text:e.textContent,x:b.x,y:b.y,right:b.x+b.width,bottom:b.y+b.height};}).filter(b=>b.x<0||b.y<0||b.right>360||b.bottom>280));expect(clipped,lesson.id).toEqual([]);
   expect(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1)).toBe(true);
   if(['bio-auge','bio-ohr','bio-verdauung','bio-zelle','bio-menschenzelle','soc-landtag','soc-bundestag','geo-wasser'].includes(lesson.id))await page.screenshot({path:`test-results/${lesson.id}-${viewport.width}.png`});
   await page.getByRole('button',{name:subject,exact:true}).click();await expect(page.locator(`[data-lesson="${lesson.id}"]`)).toBeFocused();
  }
 }
});
test('Sachfachtafeln bleiben offline erreichbar',async({page,context})=>{
 await page.goto('/');await page.getByRole('button',{name:'Tafelwerk',exact:true}).click();await page.getByRole('button',{name:'Biologie',exact:true}).click();await page.locator('[data-lesson="bio-auge"]').click();await page.evaluate(()=>navigator.serviceWorker.ready);await context.setOffline(true);await page.reload();await page.getByRole('button',{name:'Tafelwerk',exact:true}).click();await page.getByRole('button',{name:'Biologie',exact:true}).click();await page.locator('[data-lesson="bio-auge"]').click();await expect(page.locator('.subject-diagram')).toBeVisible();await context.setOffline(false);
});
