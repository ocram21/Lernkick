import {test,expect} from './appTest';
async function stored(page:import('@playwright/test').Page){return page.evaluate(()=>new Promise<any>(resolve=>{const r=indexedDB.open('lernkick',1);r.onsuccess=()=>{const q=r.result.transaction('user').objectStore('user').get('data');q.onsuccess=()=>{resolve(q.result);r.result.close();};};}));}
test('Mathehilfe bleibt nach Reload als Hilfe gespeichert',async({page})=>{
 await page.goto('/');await page.locator('[data-module="math"]').click();await page.getByRole('button',{name:'Üben',exact:true}).click();await page.getByRole('button',{name:'Hilfe',exact:true}).click();
 await expect.poll(async()=>(await stored(page)).rounds.math.helpLevel).toBe(1);
 const id=(await stored(page)).rounds.math.current.id;await page.reload();await page.locator('[data-module="math"]').click();await page.getByRole('button',{name:'Üben',exact:true}).click();expect((await stored(page)).rounds.math.current.id).toBe(id);await expect(page.locator('.tool-panel')).toBeVisible();expect((await stored(page)).rounds.math.helpLevel).toBe(1);
});
test('Reset bleibt nach fehlgeschlagener Vorher-Sicherung bedienbar',async({page})=>{
 await page.goto('/');await page.getByRole('button',{name:'Einstellungen',exact:true}).click();const before=await stored(page);await page.getByRole('button',{name:'Daten löschen',exact:true}).click();await page.getByRole('checkbox').check();
 await page.evaluate(()=>{const original=IDBDatabase.prototype.transaction;IDBDatabase.prototype.transaction=function(...args:Parameters<IDBDatabase['transaction']>){if(args[1]==='readwrite')throw new DOMException('Speicher voll','QuotaExceededError');return original.apply(this,args);};});
 await page.getByRole('button',{name:'Lernfortschritt löschen',exact:true}).click();await expect(page.getByRole('dialog').getByRole('alert')).toContainText('nichts gelöscht');await expect(page.getByRole('button',{name:'Abbrechen',exact:true})).toBeEnabled();expect(await stored(page)).toEqual(before);await page.keyboard.press('Escape');await expect(page.getByRole('dialog')).toHaveCount(0);
});
test('Reflow erhält lesbare Tasten und Offlinehinweis erkennt vorhandenen Worker',async({page})=>{
 await page.goto('/');await expect(page.locator('.calculator-grid')).toBeVisible();await page.setViewportSize({width:320,height:256});for(const button of await page.locator('.calculator-grid button').all())expect((await button.boundingBox())!.height).toBeGreaterThanOrEqual(44);
 await page.setViewportSize({width:390,height:844});await page.evaluate(()=>navigator.serviceWorker.ready);await page.reload();await page.getByRole('button',{name:'Einstellungen',exact:true}).click();await expect(page.locator('.settings-install')).toContainText('Offline bereit.');
});
test('Nachschlagen gibt Tastaturfokus zurück und Browser-Zurück bleibt in App',async({page})=>{
 await page.goto('/');await page.getByRole('button',{name:'Einstellungen',exact:true}).click();await page.goBack();await expect(page.locator('.calculator-grid')).toBeVisible();await page.locator('[data-module="math"]').click();await page.getByRole('button',{name:'Üben',exact:true}).click();const button=page.getByRole('button',{name:'Regel ansehen',exact:true});await button.click();await expect(page.getByRole('dialog')).toBeVisible();await page.keyboard.press('Escape');await expect(button).toBeFocused();
});
test('Vorher-Sicherung lässt sich exportieren und erneut importieren',async({page})=>{
 await page.goto('/');await page.getByRole('button',{name:'Einstellungen',exact:true}).click();const original=await stored(page),incoming=structuredClone(original);incoming.cards=[{id:'import-card',front:'Neue Frage',back:'Neue Antwort',subject:'math',rubric:'arithmetic'}];page.on('dialog',d=>d.accept());
 await page.locator('.settings-backup input[type=file]').setInputFiles({name:'profil.json',mimeType:'application/json',buffer:Buffer.from(JSON.stringify(incoming))});await expect(page.getByRole('status')).toContainText('Sicherung übernommen');const downloadPromise=page.waitForEvent('download');await page.getByRole('button',{name:'Vorher-Sicherung exportieren',exact:true}).click();const file=await downloadPromise;const {readFile}=await import('node:fs/promises');const backup=JSON.parse(await readFile((await file.path())!,'utf8'));expect(backup.cards).toEqual(original.cards);await page.locator('.settings-backup input[type=file]').setInputFiles({name:'vorher.json',mimeType:'application/json',buffer:Buffer.from(JSON.stringify(backup))});await expect.poll(async()=>(await stored(page)).cards).toEqual(original.cards);
});
