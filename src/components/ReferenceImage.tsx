import {useEffect,useRef,useState} from 'react';
import {ZoomIn,ZoomOut,Maximize2,X} from 'lucide-react';
export function ReferenceImageZoom({src,title}:{src:string;title:string}){
 const [open,setOpen]=useState(false),[scale,setScale]=useState(1);const ref=useRef<HTMLDialogElement>(null),opener=useRef<HTMLButtonElement>(null),viewport=useRef<HTMLDivElement>(null);
 useEffect(()=>{if(!open)return;const dialog=ref.current!;dialog.showModal();return()=>{dialog.close();opener.current?.focus();};},[open]);
 function close(){setOpen(false);setScale(1);}
 function reset(){setScale(1);viewport.current?.scrollTo(0,0);}
 return <><button ref={opener} type="button" className="reference-zoom-open" aria-label={`${title} vergrößern`} onClick={event=>{event.stopPropagation();setOpen(true);}}><ZoomIn size={20}/></button>{open&&<dialog ref={ref} className="reference-zoom-dialog" aria-label={`${title} vergrößert`} onClick={event=>event.stopPropagation()} onCancel={e=>{e.preventDefault();close();}}><div className="reference-zoom-toolbar"><button type="button" aria-label="Bild verkleinern" disabled={scale<=1} onClick={()=>setScale(n=>Math.max(1,n-.5))}><ZoomOut size={20}/></button><button type="button" aria-label="Bild vergrößern" disabled={scale>=4} onClick={()=>setScale(n=>Math.min(4,n+.5))}><ZoomIn size={20}/></button><button type="button" aria-label="Bild zurücksetzen" onClick={reset}><Maximize2 size={20}/></button><button type="button" aria-label="Gesamtansicht schließen" onClick={close}><X size={20}/></button></div><div className="reference-zoom-scroll" ref={viewport} tabIndex={0} role="region" aria-label="Vergrößertes Bild verschieben"><img src={src} alt={title} style={{width:`${scale*100}%`}} draggable={false}/></div></dialog>}</>;
}
export function ReferenceImage({src,title}:{src:string;title:string}){return <><div className="reference-image-frame"><img src={src} alt={title}/></div><ReferenceImageZoom src={src} title={title}/></>;}
