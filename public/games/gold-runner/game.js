// SPDX-License-Identifier: GPL-2.0-or-later
// Gold Runner browser presentation and input, Lernkick 2026.
import {GoldRunner,WIDTH,HEIGHT} from './engine.js';
const $=id=>document.getElementById(id),canvas=$('board'),ctx=canvas.getContext('2d');
let levels,engine,current=1,completed=[],raf=0,last=0,acc=0,paused=false,hidden=false,winWait=0,reported=false,disposed=false;
const keys=new Map(),touches=new Map();let dig=0;
const send=value=>{if(parent!==window)parent.postMessage(value,location.origin);};
function persist(){send({type:'gold-runner:progress',current,completed});}
// Size both dimensions explicitly: percentage max-height on an intrinsic
// canvas can otherwise crop original bottom rows in short landscape grids.
const resize=new ResizeObserver(()=>{const stage=canvas.parentElement,r=stage.getBoundingClientRect(),width=Math.min(r.width,r.height*WIDTH/HEIGHT);canvas.style.width=`${width}px`;canvas.style.height=`${width*HEIGHT/WIDTH}px`;});resize.observe(canvas.parentElement);
const colors={ground:'#2b2d39',panel:'#494b57',ink:'#ecedf1',accent:'#00789a',gold:'#e79e35',enemy:'#ce4454',teal:'#12a49a',brick:'#86509b',buttonInk:'#ecedf1'};
function load(n,save=true){current=Math.min(100,Math.max(1,n));engine=new GoldRunner(levels[current-1]);$('level').value=String(current);paused=false;winWait=0;reported=false;keys.clear();touches.clear();dig=0;acc=0;update();draw();if(save)persist();}
function update(){
 const gold=`Gold: ${engine.remaining}`;if($('gold').value!==gold)$('gold').value=gold;
 const status=paused?'Pause – P oder Fortsetzen drücken':engine.status==='ready'?'Pfeiltasten oder Touch: Los geht’s!':engine.status==='dead'?'Erwischt! Neustart oder R: noch einmal.':engine.status==='won'?(current===100?'Level 100 geschafft! Du kannst jedes Level erneut spielen.':'Geschafft! Das nächste Level folgt …'):engine.remaining===0?'Alles Gold gesammelt – nach ganz oben!':'';if($('status').textContent!==status)$('status').textContent=status;
 const pauseLabel=paused?'Spiel fortsetzen':'Spiel pausieren';if($('pause').getAttribute('aria-label')!==pauseLabel){$('pause').setAttribute('aria-label',pauseLabel);$('pause').innerHTML=`<svg class="icon" aria-hidden="true"><use href="#${paused?'play-icon':'pause-icon'}"/></svg>`;}
}
function togglePause(){paused=!paused;keys.clear();touches.clear();dig=0;update();}
function draw(){
 const s=32;ctx.fillStyle=colors.ground;ctx.fillRect(0,0,canvas.width,canvas.height);
 for(let y=0;y<HEIGHT;y++)for(let x=0;x<WIDTH;x++){
  const t=engine.tile(x,y),px=x*s,py=y*s;
  if(t==='M'||t==='F'){ctx.fillStyle=colors.brick;ctx.fillRect(px+1,py+1,s-2,s-2);ctx.strokeStyle=colors.ground;ctx.lineWidth=2;ctx.beginPath();ctx.moveTo(px,py+16);ctx.lineTo(px+32,py+16);ctx.moveTo(px+16,py);ctx.lineTo(px+16,py+16);ctx.moveTo(px+8,py+16);ctx.lineTo(px+8,py+32);ctx.stroke();}
  if(t==='X'){ctx.fillStyle=colors.panel;ctx.fillRect(px,py,s,s);ctx.strokeStyle=colors.ink;ctx.lineWidth=1;ctx.strokeRect(px+2,py+2,s-4,s-4);}
  if(t==='H'){ctx.strokeStyle=colors.teal;ctx.lineWidth=4;ctx.beginPath();for(const a of [9,23]){ctx.moveTo(px+a,py);ctx.lineTo(px+a,py+32);}for(const a of [6,16,26]){ctx.moveTo(px+9,py+a);ctx.lineTo(px+23,py+a);}ctx.stroke();}
  if(t==='T'){ctx.fillStyle=colors.ink;ctx.fillRect(px,py+8,s,4);}
  if(t==='N'){ctx.fillStyle=colors.gold;ctx.beginPath();ctx.moveTo(px+16,py+8);ctx.lineTo(px+26,py+18);ctx.lineTo(px+16,py+27);ctx.lineTo(px+6,py+18);ctx.closePath();ctx.fill();}
 }
 for(const [i,h] of engine.holes)if(h.left<1600){const x=i%WIDTH*s,y=Math.floor(i/WIDTH)*s;ctx.fillStyle=colors.brick;const w=(1-h.left/1600)*15;ctx.fillRect(x,y,w,s);ctx.fillRect(x+s-w,y,w,s);}
 const runner=(a,enemy)=>{
  const x=a.px*s,y=a.py*s;ctx.strokeStyle=enemy?colors.enemy:colors.ink;ctx.fillStyle=ctx.strokeStyle;ctx.lineWidth=4;ctx.lineCap='square';ctx.fillRect(x+11,y+2,10,9);ctx.beginPath();ctx.moveTo(x+16,y+11);ctx.lineTo(x+16,y+22);ctx.moveTo(x+6,y+14);ctx.lineTo(x+26,y+14);ctx.moveTo(x+16,y+21);ctx.lineTo(x+9,y+29);ctx.moveTo(x+16,y+21);ctx.lineTo(x+23,y+29);ctx.stroke();if(a.gold){ctx.fillStyle=colors.gold;ctx.fillRect(x+12,y+14,8,7);}
 };
 for(const e of engine.enemies)runner(e,true);runner(engine.hero,false);
}
function frame(now){
 if(disposed)return;const dt=Math.min(100,now-last);last=now;
 if(engine&&!paused&&!hidden&&(engine.status==='playing'||engine.status==='won'&&current<100||dig||keys.size||touches.size)){
  acc+=dt;while(acc>=20){acc-=20;const input=[...touches.values(),...keys.values()].at(-1)||0;engine.step(input,dig);dig=0;
   if(engine.status==='won'){
    if(!reported){completed=[...new Set([...completed,current])].sort((a,b)=>a-b);reported=true;persist();}
    winWait+=20;if(winWait>=900&&current<100){load(current+1);break;}
   }
  }update();draw();
 }raf=requestAnimationFrame(frame);
}
const mapping={ArrowRight:1,d:1,ArrowLeft:2,a:2,ArrowUp:3,w:3,ArrowDown:4,s:4};
function keydown(e){
 if(e.target instanceof HTMLSelectElement||e.target instanceof HTMLAnchorElement||e.ctrlKey||e.metaKey||e.altKey)return;
 const k=e.key.length===1?e.key.toLowerCase():e.key;
 if(mapping[k]){e.preventDefault();keys.delete(k);keys.set(k,mapping[k]);}
 else if(['q','z','e','x','r','p','Escape'].includes(k)){e.preventDefault();if(e.repeat)return;if(k==='r')load(current);else if(k==='p')togglePause();else if(k==='Escape')send({type:'gold-runner:back'});else dig=['q','z'].includes(k)?-1:1;}
}
function keyup(e){const k=e.key.length===1?e.key.toLowerCase():e.key;keys.delete(k);}
function clearInput(){keys.clear();touches.clear();dig=0;for(const b of document.querySelectorAll('.active'))b.classList.remove('active');}
function suspend(){clearInput();if(engine?.status==='playing'){paused=true;update();}}
window.addEventListener('keydown',keydown);window.addEventListener('keyup',keyup);window.addEventListener('blur',suspend);
document.addEventListener('visibilitychange',()=>{hidden=document.hidden;if(hidden)suspend();last=performance.now();acc=0;});
for(const b of document.querySelectorAll('[data-dir],[data-dig]')){
 b.addEventListener('pointerdown',e=>{e.preventDefault();b.setPointerCapture(e.pointerId);b.classList.add('active');if(b.dataset.dir)touches.set(e.pointerId,Number(b.dataset.dir));else dig=Number(b.dataset.dig);canvas.focus();});
 for(const name of ['pointerup','pointercancel','lostpointercapture'])b.addEventListener(name,e=>{touches.delete(e.pointerId);b.classList.remove('active');});
 // Keyboard activation of the visible controls is also supported.
 b.addEventListener('click',e=>{if(e.detail!==0)return;if(b.dataset.dig)dig=Number(b.dataset.dig);else{touches.set(-1,Number(b.dataset.dir));setTimeout(()=>touches.delete(-1),300);}});
}
$('level').addEventListener('change',()=>load(Number($('level').value)));
$('restart').addEventListener('click',()=>load(current));$('pause').addEventListener('click',togglePause);$('back').addEventListener('click',()=>send({type:'gold-runner:back'}));
window.addEventListener('message',e=>{
 if(e.origin!==location.origin||e.source!==parent)return;const v=e.data;
 if(v?.type==='gold-runner:configure'){
  if(v.colors)for(const k of Object.keys(colors))if(typeof v.colors[k]==='string'&&CSS.supports('color',v.colors[k])){colors[k]=v.colors[k];document.documentElement.style.setProperty(`--${k}`,v.colors[k]);}
  if(typeof v.material==='string'&&/^url\(["']?\//.test(v.material))document.documentElement.style.setProperty('--keycap-material',v.material);
  if(Number.isInteger(v.current)&&v.current>=1&&v.current<=100&&levels){completed=Array.isArray(v.completed)?v.completed.filter(n=>Number.isInteger(n)&&n>=1&&n<=100):[];load(v.current,false);}
 }
});
window.addEventListener('pagehide',()=>{disposed=true;cancelAnimationFrame(raf);resize.disconnect();clearInput();window.removeEventListener('keydown',keydown);window.removeEventListener('keyup',keyup);window.removeEventListener('blur',suspend);},{once:true});
try{
 const response=await fetch('./levels.json');if(!response.ok)throw new Error('Leveldaten fehlen');levels=(await response.json()).levels;
 $('level').replaceChildren(...levels.map(l=>{const o=document.createElement('option');o.value=String(l.id);o.textContent=`${l.id} / 100 · ${l.stage} · ${l.name}`;return o;}));
 canvas.tabIndex=0;load(1,false);send({type:'gold-runner:ready'});last=performance.now();raf=requestAnimationFrame(frame);
}catch(error){$('status').textContent='Gold Runner konnte nicht geladen werden. Bitte Games erneut öffnen.';console.error(error);}
