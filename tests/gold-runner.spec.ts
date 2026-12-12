import {test,expect,type Page} from './appTest';
async function read(page:Page){return page.evaluate(()=>new Promise<any>(resolve=>{const r=indexedDB.open('lernkick',1);r.onsuccess=()=>{const t=r.result.transaction('user'),g=t.objectStore('user').get('data');g.onsuccess=()=>resolve(g.result);t.oncomplete=()=>r.result.close();};}));}
async function open(page:Page){await page.goto('/');await expect(page.locator('.calculator-grid')).toBeVisible();await page.getByRole('button',{name:'Games',exact:true}).click();await page.getByRole('button',{name:'Gold Runner',exact:true}).click();const f=page.frameLocator('iframe[title="Gold Runner"]');await expect(f.getByLabel('Aktuelles Level')).toHaveText('Level 1 / 100');await expect(f.locator('select')).toHaveCount(0);return f;}
for(const viewport of [{width:320,height:568},{width:390,height:844},{width:844,height:390}])test(`Gold Runner: fifth game, fitted board, touch and all levels ${viewport.width}`,async({page,context})=>{
 await page.setViewportSize(viewport);const errors:string[]=[];page.on('pageerror',e=>errors.push(e.message));const f=await open(page);
 await expect(page.locator('.game-switcher button')).toHaveCount(4);await expect(f.getByRole('button',{name:'Links graben',exact:true})).toBeVisible();
 await expect(f.locator('#level')).toHaveText('Level 1 / 100');
 const board=(await f.locator('canvas').boundingBox())!,stage=(await f.locator('.stage').boundingBox())!;expect(board.width/board.height).toBeCloseTo(1.4,1);expect(board.height).toBeLessThanOrEqual(stage.height+1);expect(board.width).toBeLessThanOrEqual(stage.width+1);
 const size=await page.locator('.gold-runner-frame').boundingBox();expect(size!.width).toBeLessThanOrEqual(viewport.width);
 expect(await f.locator('body').evaluate(el=>({width:el.scrollWidth,height:el.scrollHeight,innerWidth:innerWidth,innerHeight:innerHeight}))).toEqual({width:Math.round(size!.width),height:Math.round(size!.height),innerWidth:Math.round(size!.width),innerHeight:Math.round(size!.height)});
 const before=await f.locator('canvas').evaluate((c:HTMLCanvasElement)=>c.toDataURL());
 const button=f.getByRole('button',{name:'Nach unten',exact:true});
 const point=(await button.boundingBox())!,cdp=await context.newCDPSession(page);
 await cdp.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x:point.x+point.width/2,y:point.y+point.height/2,id:7}]});await page.waitForTimeout(500);
 await cdp.send('Input.dispatchTouchEvent',{type:'touchCancel',touchPoints:[]});await expect(button).not.toHaveClass(/active/);await cdp.detach();
 expect(await f.locator('canvas').evaluate((c:HTMLCanvasElement)=>c.toDataURL())).not.toBe(before);
 await f.getByRole('button',{name:'Spiel pausieren'}).click();const paused=await f.locator('canvas').evaluate((c:HTMLCanvasElement)=>c.toDataURL());await page.waitForTimeout(150);expect(await f.locator('canvas').evaluate((c:HTMLCanvasElement)=>c.toDataURL())).toBe(paused);
 const pausedBoard=(await f.locator('canvas').boundingBox())!,status=(await f.locator('#status').boundingBox())!;expect(pausedBoard.y+pausedBoard.height).toBeLessThanOrEqual(status.y+1);
 await page.screenshot({path:`test-results/gold-runner-${viewport.width}.png`});
 await f.getByRole('button',{name:'Zur Games-Auswahl'}).click();await expect(page.locator('.gold-runner-frame')).toHaveCount(0);await expect(page.locator('.puzzle-board')).toBeVisible();expect(errors).toEqual([]);
});
test('Gold Runner: original tutorial solved through keyboard, automatic transition, no points, persisted offline',async({page,context})=>{
 await page.clock.install();const f=await open(page);const before=await read(page);await f.locator('canvas').focus();
 for(const [key,ms] of [['ArrowDown',5000],['ArrowRight',6000],['ArrowUp',1500],['ArrowRight',1000],['ArrowUp',5000]] as const){await page.keyboard.down(key);await page.clock.runFor(ms);await page.keyboard.up(key);}
 await expect(f.locator('#level')).toHaveText('Level 2 / 100');await expect.poll(async()=>(await read(page)).puzzle.goldRunner?.completed).toEqual([1]);
 expect((await read(page)).journey.totalPoints).toBe(before.journey.totalPoints);expect((await read(page)).puzzle.sokoban).toEqual(before.puzzle.sokoban);
 await page.keyboard.press('Escape');await expect(page.locator('iframe[title="Gold Runner"]')).toHaveCount(0);await page.getByRole('button',{name:'Ausgang',exact:true}).click();await expect(page.locator('.game-counts>span')).toHaveCount(4);await expect(page.locator('#games-rounds')).toContainText('Gold Runner: 1 erfolgreiche Runden');
 await page.evaluate(()=>navigator.serviceWorker.ready);await page.reload();await expect(page.locator('.calculator-grid')).toBeVisible();await context.setOffline(true);await page.reload();await page.getByRole('button',{name:'Games',exact:true}).click();await page.getByRole('button',{name:'Gold Runner',exact:true}).click();await expect(f.locator('#level')).toHaveText('Level 2 / 100');await expect(f.locator('select')).toHaveCount(0);await expect(f.locator('canvas')).toBeVisible();
 expect(await page.evaluate(async()=>{for(const path of ['games/gold-runner/LICENSE.txt','games/gold-runner/sources.html','games/gold-runner/upstream/game_blb.txt']){const r=await fetch(path);if(!r.ok)return false;}return true;})).toBe(true);
 expect((await read(page)).puzzle.goldRunner.completed).toEqual([1]);
});
test('Gold Runner: alte frei gewählte Level bleiben erhalten, die erste Lücke ist als Nächstes dran',async({page})=>{
 await page.goto('/');await expect(page.locator('.calculator-grid')).toBeVisible();await page.evaluate(()=>new Promise<void>(resolve=>{const r=indexedDB.open('lernkick',1);r.onsuccess=()=>{const t=r.result.transaction('user','readwrite'),s=t.objectStore('user'),g=s.get('data');g.onsuccess=()=>{const d=g.result;d.puzzle.goldRunner={current:100,completed:[1,3,10]};d.puzzle.game='goldrunner';s.put(d,'data');};t.oncomplete=()=>resolve();};}));await page.reload();await page.getByRole('button',{name:'Games',exact:true}).click();const f=page.frameLocator('iframe[title="Gold Runner"]');await expect(f.locator('#level')).toHaveText('Level 2 / 100');await expect.poll(async()=>(await read(page)).puzzle.goldRunner).toEqual({current:2,completed:[1,3,10]});await page.reload();await page.getByRole('button',{name:'Games',exact:true}).click();await expect(f.locator('#level')).toHaveText('Level 2 / 100');
});
