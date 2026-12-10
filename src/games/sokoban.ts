import {z} from 'zod';
import levels from './sokobanLevels.json' with {type:'json'};
export const sokobanLevels=levels;
export const sokobanLevelCount=levels.length;
export function sokobanMap(level:number){const rows=levels[level];const width=Math.max(...rows.map(r=>r.length)),height=rows.length;const walls=new Set<number>(),goals=new Set<number>(),boxes:number[]=[];let player=-1;rows.forEach((row,y)=>[...row].forEach((c,x)=>{const p=y*width+x;if(c==='#')walls.add(p);if('.+*'.includes(c))goals.add(p);if('$*'.includes(c))boxes.push(p);if('@+'.includes(c))player=p;}));const outside=new Set<number>(),queue:number[]=[];for(let p=0;p<width*height;p++)if(!walls.has(p)&&(p<width||p>=width*(height-1)||p%width===0||p%width===width-1)){outside.add(p);queue.push(p);}for(let i=0;i<queue.length;i++)for(const d of [0,1,2,3]){const n=neighbor(queue[i],d,width,height);if(n>=0&&!walls.has(n)&&!outside.has(n)){outside.add(n);queue.push(n);}}const floor=new Set(Array.from({length:width*height},(_,p)=>p).filter(p=>!walls.has(p)&&!outside.has(p)));return {width,height,walls,goals,boxes,player,floor};}
function neighbor(p:number,d:number,w:number,h:number){const x=p%w+[0,1,0,-1][d],y=Math.floor(p/w)+[-1,0,1,0][d];return x<0||x>=w||y<0||y>=h?-1:y*w+x;}
const position=z.number().int().min(0).max(1000),frame=z.object({player:position,boxes:z.array(position).max(20)});
const checkpoint=z.object({level:z.number().int().min(0).max(sokobanLevelCount-1),player:position,boxes:z.array(position).max(20),moves:z.number().int().nonnegative(),history:z.array(frame).max(2000)});
export const sokobanSchema=z.object({sequential:z.literal(true).optional(),suspended:checkpoint.optional(),level:z.number().int().min(0).max(sokobanLevelCount-1),player:position,boxes:z.array(position).max(20),moves:z.number().int().nonnegative(),history:z.array(frame).max(2000),completed:z.array(z.number().int().min(0).max(sokobanLevelCount-1)).max(sokobanLevelCount)}).refine(s=>{if(!levels[s.level])return false;const map=sokobanMap(s.level);const valid=(f:z.infer<typeof frame>,m:ReturnType<typeof sokobanMap>)=>m.floor.has(f.player)&&f.boxes.length===m.boxes.length&&new Set(f.boxes).size===f.boxes.length&&!f.boxes.includes(f.player)&&f.boxes.every(p=>m.floor.has(p));return [s,...s.history].every(f=>valid(f,map))&&(!s.suspended||Boolean(levels[s.suspended.level])&&[s.suspended,...s.suspended.history].every(f=>valid(f,sokobanMap(s.suspended!.level))));},'Ungültiger Sokoban-Spielstand');
export type SokobanState=z.infer<typeof sokobanSchema>;
export function startSokoban(level=0,completed:number[]=[]):SokobanState{const map=sokobanMap(level);return {sequential:true,level,player:map.player,boxes:map.boxes,moves:0,history:[],completed};}
export function sokobanWon(s:SokobanState){const map=sokobanMap(s.level);return s.boxes.every(p=>map.goals.has(p));}
export function moveSokoban(s:SokobanState,direction:number):SokobanState{if(!Number.isInteger(direction)||direction<0||direction>3||sokobanWon(s))return s;const map=sokobanMap(s.level),next=neighbor(s.player,direction,map.width,map.height);if(!map.floor.has(next))return s;let boxes=s.boxes;if(boxes.includes(next)){const beyond=neighbor(next,direction,map.width,map.height);if(!map.floor.has(beyond)||boxes.includes(beyond))return s;boxes=boxes.map(p=>p===next?beyond:p);}const updated={...s,player:next,boxes,moves:s.moves+1,history:[...s.history,{player:s.player,boxes:s.boxes}].slice(-2000)};return sokobanWon(updated)?{...updated,completed:[...new Set([...s.completed,s.level])]}:updated;}
export function undoSokoban(s:SokobanState):SokobanState{const last=s.history.at(-1);return last?{...s,...last,moves:Math.max(0,s.moves-1),history:s.history.slice(0,-1)}:s;}

/** Adopt the ordered path once, keeping a previously selected later board for its turn. */
export function sequenceSokoban(s:SokobanState):SokobanState{
 if(s.sequential)return s;
 const first=levels.findIndex((_,i)=>!s.completed.includes(i));
 if(first<0||s.level===first||s.level===first-1&&sokobanWon(s))return {...s,sequential:true};
 const {level,player,boxes,moves,history}=s;
 return {...startSokoban(first,s.completed),suspended:{level,player,boxes,moves,history}};
}
export function nextSokoban(s:SokobanState):SokobanState{
 if(!sokobanWon(s)||s.level===levels.length-1)return s;
 const level=s.level+1;
 if(s.suspended?.level===level)return {...s.suspended,sequential:true,completed:s.completed};
 return {...startSokoban(level,s.completed),...(s.suspended?{suspended:s.suspended}:{})};
}
export function restartSokoban(s:SokobanState):SokobanState{return {...startSokoban(s.level,s.completed),...(s.suspended?{suspended:s.suspended}:{})};}
