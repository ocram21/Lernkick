import {chromium} from 'playwright';
import {readFileSync} from 'node:fs';
import assert from 'node:assert/strict';
const url=process.argv[2]||'http://127.0.0.1:4173/',expected=JSON.parse(readFileSync(new URL('../public/release.json',import.meta.url),'utf8'));
const browser=await chromium.launch();
try{
 const context=await browser.newContext({viewport:{width:390,height:844}}),page=await context.newPage(),errors=[];page.on('pageerror',e=>errors.push(e.message));
 async function unlock(){if(await page.locator('#access-pin').count()){const code=await page.evaluate(()=>{const p=new Intl.DateTimeFormat('de-DE',{timeZone:'Europe/Berlin',day:'2-digit',month:'2-digit',year:'numeric'}).formatToParts(new Date());const v=t=>p.find(x=>x.type===t).value;return String(Math.floor(Math.sqrt(Number(v('day')+v('month')+v('year'))))).padStart(4,'0');});await page.locator('#access-pin').fill(code);await page.getByRole('button',{name:'Öffnen',exact:true}).click();}await page.locator('.calculator-grid').waitFor();}
 const response=await page.goto(url,{waitUntil:'networkidle'});assert.equal(response.status(),200);await unlock();const release=await context.request.get(new URL('release.json?verify='+Date.now(),url).href);assert.equal((await release.json()).release,expected.release);
 await page.screenshot({path:'/tmp/lernkick-release-home.png'});await page.setViewportSize({width:320,height:256});await page.locator('[data-module="nback"]').scrollIntoViewIfNeeded();await page.screenshot({path:'/tmp/lernkick-release-reflow.png'});for(const button of await page.locator('.calculator-grid button').all())assert((await button.boundingBox()).height>=44);
 await page.setViewportSize({width:390,height:844});await page.getByRole('button',{name:'Einstellungen',exact:true}).click();await page.getByRole('switch',{name:'Mit Pink',exact:true}).click();await page.screenshot({path:'/tmp/lernkick-release-pink.png'});await page.getByRole('button',{name:'Training',exact:true}).click();
 await page.evaluate(()=>navigator.serviceWorker.ready);await page.reload();await unlock();await context.setOffline(true);await page.reload();await unlock();await page.getByRole('button',{name:'Tafelwerk',exact:true}).click();await page.locator('[data-lesson="vorzeichen"]').click();await page.getByRole('heading',{name:'Mal und Geteilt',exact:true}).waitFor();await page.getByRole('button',{name:'Training',exact:true}).click();await page.locator('[data-module="vocabulary"]').click();await page.getByRole('heading',{name:'Games',exact:true}).waitFor();assert.deepEqual(errors,[]);
 console.log(JSON.stringify({url,release:expected.release,http:200,offline:'Start, Tafelwerk und Games bestanden',runtimeErrors:errors}));
}finally{await browser.close();}
