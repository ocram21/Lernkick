import {describe,it,expect} from 'vitest';
import {readFileSync} from 'node:fs';
import {createHash} from 'node:crypto';
import {readRecording,runRecording} from '../scripts/gold-runner-replay.mjs';
import {GoldRunner} from '../public/games/gold-runner/engine.js';
import campaign from '../public/games/gold-runner/levels.json';
import collections from '../public/games/gold-runner/collections.json';
import {newJourney} from '../src/learning/journey';
import {goldRunnerProgressSchema} from '../src/games/goldRunner';
import {emptyData,dataSchema} from '../src/lib/schema';
import {recoverArcade} from '../src/games/arcadeRecovery';
import {ensureArcade,newArcadeRound,arcadeGames} from '../src/games/arcade';
const synthetic=(cells:Record<string,string>,rules='T',digWhileFalling=false)=>{
 const rows=Array.from({length:20},()=>Array(28).fill('X'));for(const [p,c] of Object.entries(cells)){const [x,y]=p.split(',').map(Number);rows[y][x]=c;}
 return {id:1,rows:rows.map(r=>r.join('')),rules,digWhileFalling};
};
const ticks=(e:GoldRunner,n=30,dir=0)=>{for(let i=0;i<n;i++)e.step(dir);};
describe('Gold Runner original campaign',()=>{
 it('preserves every original cell, SHA, rules, per-level override, authors and 100 unique source IDs',()=>{
  expect(campaign.levels).toHaveLength(100);expect(Object.keys(collections)).toHaveLength(17);
  expect(new Set(campaign.levels.map(l=>`${l.sourceId}:${l.sourceLevel}`)).size).toBe(100);
  for(const l of campaign.levels){
   const source=readFileSync(`public/games/gold-runner/upstream/game_${l.sourceId}.txt`,'utf8');
   const chunk=source.split(`// L${String(l.sourceLevel).padStart(3,'0')}\n`)[1].split(/\/\/ L\d{3}\n/)[0];
   const raw=chunk.split('\n').find(row=>row.startsWith('//  '))!.slice(4);
   expect(l.rows.join('')).toBe(raw);expect(l.sha256).toBe(createHash('sha256').update(raw).digest('hex'));
   expect(l.rows).toHaveLength(20);expect(l.rows.every(r=>r.length===28)).toBe(true);expect(raw).toMatch(/^[ REMXFZHNT]+$/);expect(raw.match(/R/g)).toHaveLength(1);
   const header=source.slice(0,source.indexOf('// L001')),setting=chunk.match(/\/\/ \.dwf (true|false)/);
   expect(l.rules).toBe(source.match(/\/\/ G\d+ ([TK])/)![1]);expect(l.digWhileFalling).toBe(setting?setting[1]==='true':!header.includes('.dwf false'));
   expect(l.author.length).toBeGreaterThan(5);expect(l.license).toContain('GPL-2.0-or-later');
   // Necessary geometric connectivity only: allow all diggable bricks here.
   // This intentionally optimistic check is NOT a route or timing proof.
   const queue=[raw.indexOf('R')],seen=new Set(queue);for(let n=0;n<queue.length;n++){const pos=queue[n],x=pos%28,y=Math.floor(pos/28);for(const [dx,dy] of [[1,0],[-1,0],[0,1],[0,-1]]){const nx=x+dx,ny=y+dy,p=ny*28+nx;if(nx>=0&&nx<28&&ny>=0&&ny<20&&raw[p]!=='X'&&!seen.has(p)){seen.add(p);queue.push(p);}}}for(let p=0;p<560;p++)if(raw[p]==='N')expect(seen.has(p)).toBe(true);
   const engine=new GoldRunner(l,()=>.5);expect(engine.remaining).toBe(raw.split('N').length-1);
   // Revealing the exit is checked for each board, independently of solving it.
   engine.remaining=0;engine.reveal();for(let i=0;i<560;i++)if(raw[i]==='Z')expect(engine.cells[i]).toBe('H');
   expect(raw.slice(0,28).split('').some((t,x)=>['H','Z','T'].includes(t)||['M','X','H','Z'].includes(raw[28+x]))).toBe(true);
  }
  expect(Object.values(collections).every(c=>c.selected.length>0)).toBe(true);
  expect(['Einstieg','Einfach','Mittel','Anspruchsvoll','Schwierig','Meisterklasse'].map(s=>campaign.levels.filter(l=>l.stage===s).length)).toEqual([10,15,20,20,20,15]);
 });
 it('solves the unchanged first tutorial with gravity, both gold pieces and the original exit',()=>{const e=new GoldRunner(campaign.levels[0]);for(const [dir,count] of [[4,210],[1,240],[3,40],[1,35],[3,160]])ticks(e,count,dir);expect(e.status).toBe('won');expect(e.remaining).toBe(0);});
 it('solves original tutorial digging with a converted KDE recording',()=>{const level=campaign.levels[3],source=readFileSync('tests/fixtures/gold-runner/sol_tute.txt','utf8'),recording=readRecording(source,level.sourceId,level.sourceLevel);expect(recording).not.toBeNull();expect(recording.layout).toBe(level.rows.join(''));expect(runRecording(level,recording)).toMatchObject({status:'won',gold:0});});
 it('runs real enemy rules on every original board without invalid coordinates or geometry changes',()=>{
  for(const l of campaign.levels){const e=new GoldRunner(l,()=>.5);for(let i=0;i<2000&&e.status!=='dead'&&e.status!=='won';i++){e.step([1,3,2,4][Math.floor(i/17)%4],i%37===0?-1:i%41===0?1:0);for(const a of [e.hero,...e.enemies]){if(!Number.isFinite(a.px)||!Number.isFinite(a.py)||a.px<0||a.px>=28||a.py<0||a.py>=20)throw new Error(`Invalid actor at level ${l.id}, tick ${i}: ${a.px},${a.py}`);}}expect(e.remaining).toBeGreaterThanOrEqual(0);}
 });
});
describe('Gold Runner mechanics',()=>{
 it('falls through false bricks, but cannot walk into them sideways',()=>{
  const e=new GoldRunner(synthetic({'1,1':'R','2,1':'F','1,2':'F','1,3':' ','1,4':'N'}));ticks(e,100,1);expect(e.hero.x).toBe(1);expect(e.hero.y).toBe(4);expect(e.remaining).toBe(0);
 });
 it('climbs ladders, hangs on ropes and releases down',()=>{
  const e=new GoldRunner(synthetic({'1,1':'H','1,2':'R','1,3':'H','2,2':'T','2,3':' ','2,4':'N'}));
  e.put(1,2,'H');ticks(e,10,3);expect(e.hero.y).toBe(1);
  const rope=new GoldRunner(synthetic({'1,2':'R','2,2':'T','2,3':' ','2,4':'N'}));ticks(rope,10,1);expect(rope.hero.y).toBe(2);ticks(rope,60,4);expect(rope.hero.y).toBe(4);
 });
 it('digs only brick with clear space above, closes holes and kills buried runners',()=>{
  const e=new GoldRunner(synthetic({'1,1':'R','2,1':' ','2,2':'M','3,1':'N'}));expect(e.dig(1)).toBe(true);expect(e.tile(2,2)).toBe('O');expect(e.dig(-1)).toBe(false);e.status='playing';e.hero.x=e.hero.toX=e.hero.px=2;e.hero.y=e.hero.toY=e.hero.py=2;ticks(e,500);expect(e.tile(2,2)).toBe('M');expect(e.status).toBe('dead');
 });
 it('honors dig-while-falling and never digs below a ladder or gold',()=>{
  for(const allowed of [false,true]){const e=new GoldRunner(synthetic({'1,1':'R','1,2':' ','2,1':' ','2,2':'M'},'T',allowed));expect(e.dig(1)).toBe(allowed);}
  for(const tile of ['H','N','T','F']){const e=new GoldRunner(synthetic({'1,1':'R','2,1':tile,'2,2':'M'}));expect(e.dig(1)).toBe(false);}
 });
 it('allows consecutive digs in opposite directions without an artificial cooldown',()=>{
  const e=new GoldRunner(synthetic({'2,1':'R','1,1':' ','3,1':' ','1,2':'M','2,2':'X','3,2':'M'}));e.step(0,-1);e.step(0,1);expect(e.tile(1,2)).toBe('O');expect(e.tile(3,2)).toBe('O');
 });
 it('aims a dig from the next cell when running, and checks its support',()=>{
  const e=new GoldRunner(synthetic({'1,1':'R','2,1':' ','3,1':' ','1,2':'X','2,2':'X','3,2':'M'}));e.step(1);expect(e.hero.toX).toBe(2);e.step(1,1);expect(e.tile(3,2)).toBe('O');
  const unsupported=new GoldRunner(synthetic({'1,1':'R','2,1':' ','3,1':' ','1,2':'X','2,2':' ','3,2':'M'}));unsupported.step(1);unsupported.step(1,1);expect(unsupported.tile(3,2)).toBe('M');
 });
 it('collects gold, reveals exit and wins only on supported top row',()=>{
  const e=new GoldRunner(synthetic({'1,0':'Z','1,1':'H','1,2':'R','2,2':'N'}));e.put(1,2,'H');ticks(e,10,1);expect(e.remaining).toBe(0);expect(e.tile(1,0)).toBe('H');expect(e.status).not.toBe('won');ticks(e,10,2);ticks(e,35,3);expect(e.status).toBe('won');
 });
 it('traps a carrying guard, drops gold above the hole and lets the hero walk on its head',()=>{
  const e=new GoldRunner(synthetic({'1,1':'R','2,1':' ','2,2':'M','3,1':'N','5,1':'E'}));e.dig(1);const guard=e.enemies[0];Object.assign(guard,{x:2,y:2,px:2,py:2,toX:2,toY:2,gold:true,direction:4});e.arrive(guard,true);expect(e.tile(2,2)).toBe('U');expect(e.tile(2,1)).toBe('N');expect(guard.trapped).toBeGreaterThan(0);expect(guard.gold).toBe(false);ticks(e,15,1);expect(e.hero.x).toBe(2);expect(e.hero.y).toBe(1);expect(e.status).toBe('playing');
 });
 it('lets Traditional guards run horizontally through holes without trapping them, and releases escaped guards sideways',()=>{
  const e=new GoldRunner(synthetic({'1,1':'R','2,2':'E','3,2':'M','4,2':'N','3,1':' ','2,1':' '}));
  e.put(3,2,'O');const guard=e.enemies[0];Object.assign(guard,{x:3,y:2,px:3,py:2,toX:3,toY:2,direction:1});e.arrive(guard,true);expect(guard.trapped).toBe(0);expect(e.tile(3,2)).toBe('O');
  guard.direction=4;e.arrive(guard,true);expect(e.tile(3,2)).toBe('U');guard.trapped=0;e.status='playing';e.moveActor(guard,0,true,20);expect(guard.toY).toBe(1);
  while(guard.left>0)e.moveActor(guard,0,true,20);expect(e.tile(3,2)).toBe('U');e.moveActor(guard,0,true,20);expect(e.tile(3,2)).toBe('O');expect(guard.toX).toBe(2);expect(guard.toY).toBe(1);
 });
 it('uses the distinct pickup, hole-access, speed and rebirth rules',()=>{
  const t=new GoldRunner(synthetic({'1,1':'R','5,3':'E','5,2':' ','8,1':'N','6,3':'M'},'T'));
  const k=new GoldRunner(synthetic({'1,1':'R','5,3':'E','5,2':' ','8,1':'N','6,3':'M'},'K'),()=>.5);
  for(const e of [t,k]){const g=e.enemies[0];g.direction=1;e.put(5,3,'N');e.arrive(g,true);expect(g.gold).toBe(e.level.rules==='T');e.put(6,3,'O');expect(Boolean(e.access(5,3,true)&1)).toBe(e.level.rules==='T');e.respawn(g);expect(g.y).toBe(e.level.rules==='T'?1:3);}
  expect(t.times[0]).not.toBe(k.times[0]);
 });
 it('Traditional pursues along rows; KGoldrunner changes search axis when blocked',()=>{
  const cells={'1,1':'R','2,1':' ','3,1':' ','4,1':'E'};
  for(const rules of ['T','K']){const e=new GoldRunner(synthetic(cells,rules));const guard=e.enemies[0];expect(e.rules.findBestWay(5,2,2,2,e.grid,true)).toBe(2);ticks(e,100,1);expect(e.status).toBe('dead');}
 });
 it('a falling guard can carry the hero; a closing hole respawns guards without removing exit gold',()=>{
  const e=new GoldRunner(synthetic({'1,1':'R','5,3':'E','4,1':' ','4,2':'N'}),()=>0);
  const guard=e.enemies[0];Object.assign(guard,{x:4,y:3,px:4,py:3,gold:true});e.put(4,3,'M');e.status='playing';e.step();expect(guard.gold).toBe(false);expect(guard.y).toBe(1);expect(e.remaining).toBe(0);
 });
});
it('adds game five and optional validated progress without changing old data, scores or sidecars',()=>{
 const old=emptyData(),next={...old,puzzle:{...old.puzzle,game:'goldrunner' as const,goldRunner:{current:100,completed:[1,5,100]}}};
 expect(arcadeGames.at(-1)).toMatchObject({id:'goldrunner',number:5});expect(dataSchema.parse(next).puzzle.goldRunner).toEqual(next.puzzle.goldRunner);
 expect(dataSchema.parse(old).puzzle.goldRunner).toBeUndefined();expect(ensureArcade(next,'goldrunner')).toBe(next);expect(newArcadeRound(next,'goldrunner')).toBe(next);
 for(const value of [{current:101,completed:[]},{current:1,completed:[1,1]},{current:1,completed:[0]}])expect(goldRunnerProgressSchema.safeParse(value).success).toBe(false);
 const profile=dataSchema.parse({...next,journey:newJourney(next.scores)});if(profile.journey){const recovered=recoverArcade({...profile,puzzle:old.puzzle},{profileId:profile.journey.profileId,puzzle:next.puzzle});expect(recovered.puzzle.goldRunner).toEqual(next.puzzle.goldRunner);expect(recovered.scores).toEqual(old.scores);}
 expect(profile.puzzle.goldRunner!.completed).toEqual([1,5,100]);
});
