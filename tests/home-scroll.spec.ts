import {test,expect} from './appTest';
const viewports=[{width:320,height:568},{width:360,height:640},{width:375,height:667},{width:390,height:664},{width:393,height:852}];
for(const viewport of viewports)for(const compact of [false,true])for(const safe of [false,true])test(`Startseite passt ${viewport.width}x${viewport.height}, kompakt ${compact}, Sicherheitsabstände ${safe}`,async({page})=>{
 await page.setViewportSize(viewport);
 if(safe){const client=await page.context().newCDPSession(page);await client.send('Emulation.setSafeAreaInsetsOverride',{insets:{top:47,bottom:34,left:0,right:0}});}
 await page.goto('/');await expect(page.locator('.calculator-grid')).toBeVisible();
 if(compact){await page.getByRole('button',{name:'Einstellungen',exact:true}).click();await page.getByRole('switch',{name:'Kompakt',exact:true}).click();await page.getByRole('button',{name:'Training',exact:true}).click();}
 const layout=await page.evaluate(()=>{const nav=document.querySelector('.bottom-nav')!.getBoundingClientRect();return {height:innerHeight,documentHeight:document.documentElement.scrollHeight,navTop:nav.top,overscroll:getComputedStyle(document.documentElement).overscrollBehaviorY,keys:[...document.querySelectorAll('.calculator-grid .calculator-key')].map(e=>{const r=e.getBoundingClientRect();return {name:e.getAttribute('data-module'),height:r.height,bottom:r.bottom,children:[...e.children].filter(c=>!c.classList.contains('sr-only')).map(c=>{const b=c.getBoundingClientRect();return {top:b.top-r.top,bottom:b.bottom-r.top};})};})};});
 expect(layout.documentHeight).toBeLessThanOrEqual(layout.height+1);expect(layout.overscroll).toBe('none');expect(layout.keys).toHaveLength(9);
 for(const key of layout.keys){expect(key.height,key.name!).toBeGreaterThanOrEqual(44);expect(key.bottom,key.name!).toBeLessThanOrEqual(layout.navTop+1);for(const child of key.children){expect(child.top,key.name!).toBeGreaterThanOrEqual(-1);expect(child.bottom,key.name!).toBeLessThanOrEqual(key.height+1);}if(key.children.length===2)expect(key.children[0].bottom,key.name!).toBeLessThanOrEqual(key.children[1].top+1);}
 await page.evaluate(()=>window.scrollTo(0,100));expect(await page.evaluate(()=>window.scrollY)).toBe(0);
});
