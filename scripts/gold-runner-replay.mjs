// SPDX-License-Identifier: GPL-2.0-or-later
// Decode KDE KGoldrunner's recording format; see kgrlevelplayer.cpp, doRecordedMove.
import {GoldRunner} from '../public/games/gold-runner/engine.js';
export function readRecording(source,prefix,number){
 const key=`[${prefix}${String(number).padStart(3,'0')}]`,part=source.split(key)[1]?.split(/^\[/m)[0];
 if(!part)return null;const field=name=>part.match(new RegExp(`^${name}=(.*)$`,'m'))?.[1];
 const content=field('Content');return content?{content:content.split(',').map(Number),layout:field('Layout'),mode:Number(field('Mode')),draws:field('Draws')}:null;
}
// Approximate playback: mouse targets are translated to cell directions. This
// cannot faithfully reproduce KDE's sub-cell motion or enemy random sequence.
// A recording that does not win here is NOT evidence that its level is unsolvable.
export function runRecording(level,recording){
 if(recording.layout!==level.rows.join(''))return {status:'layout-mismatch',ticks:0};
 if(level.rows.join('').includes('E'))return {status:'enemy-replay-not-supported',ticks:0};
 const e=new GoldRunner(level,()=>0.5),bytes=recording.content;let idx=0,ticks=0,mode=recording.mode,dig=0;
 function advance(direction,count){for(let i=0;i<count&&e.status!=='won'&&e.status!=='dead';i++){e.step(direction,dig);dig=0;ticks++;}}
 while(idx<bytes.length&&ticks<100000&&e.status!=='won'&&e.status!=='dead'){
  const code=bytes[idx];if(code===0||code===255)break;
  if(code<128){if(idx+2>=bytes.length)return {status:'invalid-recording',ticks};const [x,y,count]=bytes.slice(idx,idx+3);idx+=3;for(let i=0;i<count&&e.status!=='won'&&e.status!=='dead';i++){const dx=x-1-e.hero.x,dy=y-1-e.hero.y,access=e.access(e.hero.x,e.hero.y),direction=dy>0&&(access&8)?4:dy<0&&(access&4)?3:dx>0?1:dx<0?2:0;advance(direction,1);}continue;}
  if(code<144){const direction=code-128;idx++;if(direction===5||direction===6){if(dig)return {status:'simultaneous-dig-not-supported',ticks};dig=direction===5?1:-1;continue;}if((direction>4&&direction!==7)||idx>=bytes.length)return {status:'unsupported-direction',ticks};advance(direction===7?0:direction,bytes[idx++]);continue;}
  if(code<156){mode=code-144;idx++;continue;}if(code<160){idx++;continue;}
  if(code<224)return {status:'unsupported-action',ticks};
  if(code===234){idx++;continue;}return {status:'speed-change-not-supported',ticks};
 }
 // Let a final already-started move arrive at its destination. No new action.
 if(e.status==='playing'&&e.remaining===0&&e.hero.toY===0)advance(0,20);
 return {status:e.status,ticks,gold:e.remaining,mode};
}
