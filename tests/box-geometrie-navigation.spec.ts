import {test,expect} from './appTest';

test('Zurück öffnet die Lernkastenauswahl und erhält die angefangene Runde',async({page})=>{
 await page.goto('/');await page.getByRole('button',{name:'Lernkasten',exact:true}).click();await page.getByRole('button',{name:'Lernen beginnen',exact:true}).click();
 const question=await page.locator('.box-card h2').innerText();await page.getByRole('button',{name:'Antwort zeigen',exact:true}).click();
 await page.getByRole('button',{name:'Zurück',exact:true}).click();await expect(page.getByRole('button',{name:'Lernen beginnen',exact:true})).toBeVisible();await expect(page.locator('.box-card')).toHaveCount(0);
 await page.getByRole('button',{name:'Lernen beginnen',exact:true}).click();await expect(page.locator('.box-card h2')).toHaveText(question);await expect(page.locator('.box-answer')).toBeVisible();
 await page.goBack();await expect(page.getByRole('button',{name:'Lernen beginnen',exact:true})).toBeVisible();await expect(page.locator('.calculator-grid')).toHaveCount(0);
});
for(const viewport of [{width:320,height:568},{width:390,height:844}])test(`Geometrie in drei lesbaren Spalten ${viewport.width}`,async({page})=>{
 await page.setViewportSize(viewport);await page.goto('/');await page.getByRole('button',{name:'Tafelwerk',exact:true}).click();await page.getByRole('button',{name:'Geometrie',exact:true}).click();
 const grid=page.locator('.tafelwerk-geometry-grid'),buttons=grid.locator('button');await expect(buttons).toHaveCount(23);
 expect(await grid.evaluate(e=>getComputedStyle(e).gridTemplateColumns.split(' ').length)).toBe(3);
 for(const button of await buttons.all()){expect(await button.evaluate(e=>e.scrollWidth<=e.clientWidth+1&&e.scrollHeight<=e.clientHeight+1)).toBe(true);expect((await button.boundingBox())!.height).toBeGreaterThanOrEqual(44);}
 if(viewport.height===844)expect(await page.locator('.tafelwerk-catalog').evaluate(e=>e.scrollHeight<=e.clientHeight+1)).toBe(true);
 await page.screenshot({path:`test-results/geometrie-auswahl-${viewport.width}.png`});
});
