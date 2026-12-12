// SPDX-License-Identifier: GPL-2.0-or-later
// Gold Runner browser engine, Lernkick 2026. Grid/access, timing and enemy
// lifecycle adapted from KGoldrunner (Ian Wadham, Marco Krüger and contributors).
import {TraditionalRules,KGoldrunnerRules} from './rules.js';
export const WIDTH=28,HEIGHT=20;
const vectors=[[0,0],[1,0],[-1,0],[0,-1],[0,1]], flags=[16,1,2,4,8];
const traditionalTimes=[[40,58,78,88,340,23],[50,68,78,88,340,32],[57,67,114,128,540,37],[60,70,134,136,660,40],[63,76,165,150,800,46],[70,80,189,165,920,51]];
const enterable=t=>!['M','X','F','U'].includes(t);
const actor=(x,y)=>({x,y,px:x,py:y,fromX:x,fromY:y,toX:x,toY:y,left:0,duration:1,gold:false,trapped:0,escaping:false,direction:0,releaseHole:null,horizontal:true,birthX:x,birthY:y});
export class GoldRunner {
 constructor(level,random=Math.random){
  if(level.rows.length!==HEIGHT||level.rows.some(r=>r.length!==WIDTH)||level.rows.join('').split('R').length!==2)throw new Error('Ungültiges Originallevel');
  this.level=level;this.random=random;this.cells=level.rows.join('').split('');this.hidden=[];this.enemies=[];this.holes=new Map();this.remaining=0;this.status='ready';this.elapsed=0;
  this.cells.forEach((t,i)=>{const x=i%WIDTH,y=Math.floor(i/WIDTH);if(t==='R'){this.hero=actor(x,y);this.cells[i]=' ';}if(t==='E'){this.enemies.push(actor(x,y));this.cells[i]=' ';}if(t==='Z'){this.hidden.push(i);this.cells[i]=' ';}if(t==='N')this.remaining++;});
  this.times=level.rules==='K'?[45,50,55,100,1000,40]:traditionalTimes[Math.min(this.enemies.length,5)];
  this.rules=level.rules==='K'?new KGoldrunnerRules():new TraditionalRules();
  this.grid={cellType:(x,y)=>this.tile(x-1,y-1),enemyMoves:(x,y)=>this.access(x-1,y-1,true),enemyOccupied:(x,y)=>this.enemies.some(e=>(e.left>0?e.toX:e.x)===x-1&&(e.left>0?e.toY:e.y)===y-1)?1:-1};
  this.reveal();
 }
 tile(x,y){return x<0||x>=WIDTH||y<0||y>=HEIGHT?'X':this.cells[y*WIDTH+x];}
 put(x,y,t){if(x>=0&&x<WIDTH&&y>=0&&y<HEIGHT)this.cells[y*WIDTH+x]=t;}
 reveal(){if(this.remaining===0){for(const i of this.hidden)this.cells[i]='H';this.hidden=[];}}
 supported(x,y){const here=this.tile(x,y),below=this.tile(x,y+1);return here==='H'||here==='T'||['M','X','U','H'].includes(below);}
 access(x,y,enemy=false){
  const here=this.tile(x,y),below=this.tile(x,y+1);if(here==='U')return enemy?4:0;if(here==='X'||here==='M')return 0;
  let bits=(enterable(here)?32:0)|(this.supported(x,y)?16:0);
  for(let d=1;d<=4;d++){
   if(d===3&&here!=='H')continue;
   const [dx,dy]=vectors[d],t=this.tile(x+dx,y+dy);
   if(enterable(t)||(d===4&&below==='F'))bits|=flags[d];
   if(enemy&&this.level.rules==='K'&&(d===1||d===2)&&t==='O')bits&=~flags[d];
  }return bits;
 }
 onEnemy(a){return this.enemies.some(e=>e!==a&&Math.abs(e.px-a.px)<.65&&Math.abs(e.py-a.py-1)<.25);}
 dig(side){
  if(side!==-1&&side!==1)return false;
  const h=this.hero;
  // Upstream aims from the next cell when already running horizontally.
  const moving=h.left>0&&h.fromY===h.toY&&h.fromX!==h.toX;
  const standingX=moving?h.toX:h.x,y=h.y;
  const standingOnEnemy=this.enemies.some(e=>Math.abs(e.px-standingX)<.65&&Math.abs(e.py-y-1)<.25);
  if(!this.level.digWhileFalling&&!this.supported(standingX,y)&&!standingOnEnemy)return false;
  const x=standingX+side;if(this.tile(x,y+1)!=='M'||![' ','O'].includes(this.tile(x,y)))return false;
  this.put(x,y+1,'O');this.holes.set((y+1)*WIDTH+x,{left:200*(this.times[5]+6),total:200*(this.times[5]+6)});return true;
 }
 startMove(a,d,enemy){
  a.direction=d;const [dx,dy]=vectors[d];if(d===0){a.left=20;a.duration=20;a.fromX=a.toX=a.x;a.fromY=a.toY=a.y;return;}
  a.fromX=a.x;a.fromY=a.y;a.toX=a.x+dx;a.toY=a.y+dy;
  const falling=!this.supported(a.x,a.y)&&!this.onEnemy(a);
  a.duration=4*this.times[enemy?(falling?3:2):(falling?1:0)];a.left=a.duration;
 }
 arrive(a,enemy){
  a.x=a.toX;a.y=a.toY;a.px=a.x;a.py=a.y;
  if(a.escaping){a.escaping=false;a.releaseHole=[a.fromX,a.fromY];}
  const t=this.tile(a.x,a.y);
  if(enemy){
   if(t==='O'&&a.direction===4){
    // Gold is surrendered ABOVE the hole; blocked surrender loses that nugget,
    // exactly as upstream (lost gold also counts towards opening the exit).
    if(a.gold){a.gold=false;if(this.tile(a.x,a.y-1)===' ')this.put(a.x,a.y-1,'N');else{this.remaining--;this.reveal();}}
    this.put(a.x,a.y,'U');a.trapped=this.times[4]*4;return;
   }
   if(a.direction===0)return;
   if(!a.gold&&t==='N'&&(this.level.rules==='T'||this.random()>=.8)){a.gold=true;this.put(a.x,a.y,' ');}
   else if(a.gold&&t===' '&&![' ','N','T'].includes(this.tile(a.x,a.y+1))&&this.random()>=.93){a.gold=false;this.put(a.x,a.y,'N');}
  }else if(t==='N'){this.put(a.x,a.y,' ');this.remaining--;this.reveal();}
 }
 respawn(a){
  if(a.gold){a.gold=false;this.remaining--;this.reveal();}
  let x=a.birthX,y=a.birthY;
  if(this.level.rules==='T'){
   const choices=[];for(let i=0;i<WIDTH;i++)if(this.tile(i,1)===' ')choices.push(i);
   if(choices.length){x=choices[Math.floor(this.random()*choices.length)];y=1;}
   else {let found=false;for(let j=2;j<HEIGHT&&!found;j++)for(let i=0;i<WIDTH&&!found;i++)if(this.tile(i,j)===' '){x=i;y=j;found=true;}}
  }
  Object.assign(a,actor(x,y),{birthX:a.birthX,birthY:a.birthY});
 }
 moveActor(a,input,enemy,dt){
  if(this.tile(a.x,a.y)==='M'){if(enemy)this.respawn(a);else this.status='dead';return;}
  if(a.left>0){a.left=Math.max(0,a.left-dt);const p=1-a.left/a.duration;a.px=a.fromX+(a.toX-a.fromX)*p;a.py=a.fromY+(a.toY-a.fromY)*p;if(a.left===0)this.arrive(a,enemy);return;}
  if(enemy&&a.trapped>0){a.trapped=Math.max(0,a.trapped-dt);return;}
  if(enemy&&this.tile(a.x,a.y)==='U'){
   if(enterable(this.tile(a.x,a.y-1))){a.escaping=true;this.startMove(a,3,true);}return;
  }

  let d=enemy?this.rules.findBestWay(a.x+1,a.y+1,this.hero.x+1,this.hero.y+1,this.grid,a.horizontal):input;
  let access=this.access(a.x,a.y,enemy);
  if((!this.supported(a.x,a.y)&&!this.onEnemy(a))||(d===4&&this.tile(a.x,a.y)==='T'))d=4;
  if(!(access&flags[d]))d=0;
  if(enemy&&d){const [dx,dy]=vectors[d];if(this.enemies.some(e=>e!==a&&(e.left>0?e.toX:e.x)===a.x+dx&&(e.left>0?e.toY:e.y)===a.y+dy&&e.direction!==d))d=0;}
  if(enemy&&this.level.rules==='K'&&d===0)a.horizontal=!a.horizontal;
  // Trapped enemies support runners, including a bridge over several holes.
  this.startMove(a,d,enemy);
  if(a.releaseHole){const [x,y]=a.releaseHole;if(this.tile(x,y)==='U')this.put(x,y,'O');a.releaseHole=null;}
 }
 step(input=0,dig=0,dt=20){
  if(!Number.isFinite(dt)||dt<=0||dt>40)throw new Error('Fixed simulation step required');
  if(this.status==='ready'&&(input||dig))this.status='playing';
  if(this.status!=='playing')return;
  this.elapsed+=dt;if(dig)this.dig(dig);
  for(const [i,h] of this.holes){h.left-=dt;if(h.left<=0){this.cells[i]='M';this.holes.delete(i);}}
  this.moveActor(this.hero,input,false,dt);
  for(const e of this.enemies)this.moveActor(e,0,true,dt);
  if(this.status==='dead')return;
  // Continuous segment positions prevent tunnelling or passing through guards.
  if(this.enemies.some(e=>Math.abs(e.px-this.hero.px)<.75&&Math.abs(e.py-this.hero.py)<.75))this.status='dead';
  if(this.status==='playing'&&this.remaining===0&&this.hero.y===0&&this.hero.left===0&&this.supported(this.hero.x,0))this.status='won';
 }
}
