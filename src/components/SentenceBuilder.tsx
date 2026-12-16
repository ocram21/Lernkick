import {useMemo,useState}from'react';
import {ArrowLeft,ArrowRight,Undo2}from'lucide-react';
import {type SentenceTask,moveToken,stableShuffle}from'../activities/content';
import {useTokenDrag}from'./useTokenDrag';
export function SentenceBuilder({task,draft,onDraft,disabled,paused}:{task:SentenceTask;draft:number[];onDraft:(value:number[])=>void;disabled:boolean;paused:boolean}){
 const [selected,setSelected]=useState<number|null>(null);
 const order=useMemo(()=>stableShuffle(task.tokens.map((_,i)=>i),task.id),[task]);
 const drag=useTokenDrag((source,target)=>{if(!disabled)onDraft(target==='bank'?draft.filter(id=>id!==Number(source)):moveToken(draft,Number(source),Number(target)));},paused||disabled);
 function shift(delta:number){if(selected===null)return;const index=draft.indexOf(selected),next=[...draft],target=index+delta;if(target<0||target>=next.length)return;[next[index],next[target]]=[next[target],next[index]];onDraft(next);}
 return <section className="sentence-builder" aria-label="Satz zusammensetzen"><p>{task.instruction}</p><p className="muted">Wörter antippen oder ziehen. Im Satz kannst du ein Wort auswählen und verschieben.</p><div className={`sentence-target ${drag.hover===String(draft.length)?'drop-hover':''}`} role="group" aria-label="Dein Satz" data-drop-target={draft.length}><div className="sentence-tiles">{draft.map((id,index)=><button className={`sentence-token ${drag.hover===String(index)?'drop-hover':''}`} key={id} disabled={disabled} data-drop-target={index} aria-pressed={selected===id} aria-label={`Baustein ${index+1}: ${task.tokens[id]}`} {...drag.bind(String(id),task.tokens[id])} onClick={()=>{if(!drag.consumeClick())setSelected(selected===id?null:id);}}>{task.tokens[id]}</button>)}</div></div>
 {!disabled&&<div className="sentence-tools" aria-label="Baustein verschieben"><button className="icon-button" aria-label="Baustein nach links" disabled={disabled||selected===null||draft.indexOf(selected)===0} onClick={()=>shift(-1)}><ArrowLeft size={19}/></button><button className="icon-button" aria-label="Baustein nach rechts" disabled={disabled||selected===null||draft.indexOf(selected)===draft.length-1} onClick={()=>shift(1)}><ArrowRight size={19}/></button><button className="text-button" disabled={disabled||selected===null} onClick={()=>{onDraft(draft.filter(id=>id!==selected));setSelected(null);}}><Undo2 size={16}/>Zurücklegen</button></div>}
 <div className="sentence-bank" role="group" aria-label="Verfügbare Bausteine" data-drop-target="bank">{order.filter(id=>!draft.includes(id)).map(id=><button className="sentence-token" disabled={disabled} key={id} aria-label={`Einsetzen: ${task.tokens[id]}`} {...drag.bind(String(id),task.tokens[id])} onClick={()=>{if(!drag.consumeClick()){onDraft([...draft,id]);setSelected(null);}}}>{task.tokens[id]}</button>)}</div>
 {drag.ghost&&<div className="country-drag-ghost" aria-hidden="true" style={{left:drag.ghost.x,top:drag.ghost.y}}>{drag.ghost.label}</div>}
 </section>;
}
