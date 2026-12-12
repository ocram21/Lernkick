import {useEffect,useRef,useState} from 'react';
import {goldRunnerProgressSchema,type GoldRunnerProgress} from '../games/goldRunner';
export function GoldRunner({progress,onProgress,onBack}:{progress?:GoldRunnerProgress;onProgress:(progress:GoldRunnerProgress)=>void;onBack:()=>void}){
 const frame=useRef<HTMLIFrameElement>(null),latest=useRef({progress,onProgress,onBack}),[ready,setReady]=useState(false),[attempt,setAttempt]=useState(0);latest.current={progress,onProgress,onBack};
 useEffect(()=>{
  const receive=(event:MessageEvent)=>{
   if(event.origin!==location.origin||event.source!==frame.current?.contentWindow)return;
   const value=event.data;
   if(value?.type==='gold-runner:ready'){
    const css=getComputedStyle(document.documentElement),token=(name:string)=>css.getPropertyValue(name).trim();
    frame.current?.contentWindow?.postMessage({type:'gold-runner:configure',...(latest.current.progress??{current:1,completed:[]}),colors:{ground:token('--calc-display'),panel:token('--surface'),ink:token('--calc-ink'),accent:token('--calc-petrol'),gold:token('--calc-orange'),enemy:token('--calc-red'),teal:token('--calc-teal'),brick:token('--calc-violet'),buttonInk:token('--surface-ink')},material:token('--cap-material')},location.origin);setReady(true);
   }
   if(value?.type==='gold-runner:progress'){const parsed=goldRunnerProgressSchema.safeParse(value);if(parsed.success)latest.current.onProgress(parsed.data);}
   if(value?.type==='gold-runner:back')latest.current.onBack();
  };
  window.addEventListener('message',receive);return()=>window.removeEventListener('message',receive);
 },[]);
 return <section className="gold-runner" aria-label="Gold Runner">{!ready&&<p role="status">Gold Runner wird geladen … <button className="text-button" onClick={()=>setAttempt(n=>n+1)}>Erneut laden</button></p>}<iframe key={attempt} ref={frame} src={`${import.meta.env.BASE_URL}games/gold-runner/index.html`} title="Gold Runner" className="gold-runner-frame"/></section>;
}
