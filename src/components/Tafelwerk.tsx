import {matchingSubjectBoards} from '../content/tafeln/sachfaecher';
import {BiologyHotspots} from './BiologyHotspots';
import {biologyBoards} from '../content/tafeln/biology';
import {LearningBoxHelp} from './LearningBoxHelp';
import { useEffect, useRef, useState } from 'react';
import { CircleHelp, ChevronLeft, ChevronRight } from 'lucide-react';
import lessonData from '../content/tafelwerk/math-lessons.json';
import { formatFractions, fractionParts, renderVisual } from '../content/tafelwerk/visuals';
import { germanCategories, germanLessons, type GermanLesson } from '../content/tafelwerk/german-lessons';
import {subjectDiagrams, SubjectDiagram, type DiagramSubject} from '../content/tafelwerk/subject-diagrams';

type Subject = 'Mathematik' | 'Geographie' | 'Sozialkunde' | 'Biologie' | 'Deutsch';
type Step = { headline:string; formula:string; explanation:string; visual:any; sub?:string };
type Lesson = { id:string; category:string; stage:string; title:string; subtitle:string; symbol:string; steps:Step[] };
const categories=lessonData.categories;
const lessons=lessonData.lessons as Lesson[];
const subjects:{name:Subject;short:string}[]=[
 {name:'Mathematik',short:'MA'},
 {name:'Deutsch',short:'D'},
 {name:'Sozialkunde',short:'SK'},
 {name:'Biologie',short:'Bio'},
 {name:'Geographie',short:'Geo'}
];
const categoryLabels:Record<string,string>={zahlen:'Zahlen',verfahren:'Rechnen',brueche:'Brüche',terme:'Terme',anwendung:'Alltag',funktionen:'Funktionen',geometrie:'Geometrie',daten:'Daten'};
function TafelSymbol({value}:{value:string}){
 const parts=fractionParts(value);
 return parts?<span className="fraction fraction-symbol"><span className="top">{parts[0]}</span><span className="bottom">{parts[1]}</span></span>:value;
}

export function Tafelwerk({initialLessonId,headerHelp=false}:{initialLessonId?:string;headerHelp?:boolean}={}){
 const initialLesson=lessons.find(item=>item.id===initialLessonId);
 const [help,setHelp]=useState(false);
 const [subject,setSubject]=useState<Subject>('Mathematik');
 const [category,setCategory]=useState<string|null>(initialLesson?.category??categories[0]?.id??null);
 const [lesson,setLesson]=useState<Lesson|null>(initialLesson??null);
 const [stepIndex,setStepIndex]=useState(0);
 const [germanCategory,setGermanCategory]=useState<GermanLesson['category']>('grammatik');
 const [germanLesson,setGermanLesson]=useState<GermanLesson|null>(null);
 const [visionMode,setVisionMode]=useState(false);
 const [subjectDiagram,setSubjectDiagram]=useState<(typeof subjectDiagrams)[number]|null>(null);
 const current=lesson?.steps[stepIndex];
 const sectionRef=useRef<HTMLElement>(null);
 const headingRef=useRef<HTMLHeadingElement>(null);
 const lastLessonId=useRef<string|null>(null);

 function showLessons(){setSubjectDiagram(null);setGermanLesson(null);setLesson(null);setStepIndex(0);}
 function openLesson(item:Lesson){
  lastLessonId.current=item.id;
  setLesson(item);
  setStepIndex(0);
 }
 function selectSubject(item:Subject){
  if(item!==subject)lastLessonId.current=null;
  setSubjectDiagram(null);setGermanLesson(null);setLesson(null);setStepIndex(0);setSubject(item);
  if(item==='Mathematik'&&!category)setCategory(categories[0]?.id??null);
 }


 useEffect(()=>{
  if(lesson||germanLesson||subjectDiagram)headingRef.current?.focus();
  else if(lastLessonId.current){
   sectionRef.current?.querySelector<HTMLButtonElement>(`[data-lesson="${lastLessonId.current}"]`)?.focus();
   lastLessonId.current=null;
  }
 },[lesson,germanLesson,subjectDiagram]);

 useEffect(()=>{
  if(lesson)sectionRef.current?.querySelector('.tafelwerk-detail')?.scrollTo(0,0);
 },[lesson,stepIndex]);

 return <><section ref={sectionRef} className="tafelwerk" aria-label="Tafelwerk" onKeyDown={event=>{
  if(!lesson||event.altKey||event.ctrlKey||event.metaKey||event.shiftKey)return;
  if(event.key==='ArrowLeft'||event.key==='ArrowRight'){
   event.preventDefault();
   setStepIndex(index=>Math.max(0,Math.min(lesson.steps.length-1,index+(event.key==='ArrowRight'?1:-1))));
  }
 }}>
  {!headerHelp&&<div className="tafelwerk-intro"><button className="box-help" aria-label="Tafelwerk-Hilfe" title="So nutzt du das Tafelwerk" onClick={()=>setHelp(true)}><CircleHelp size={20}/></button></div>}
   <div className="box-subjects tafelwerk-subject-grid" aria-label="Fach wählen">{subjects.map(({name,short})=><button className="calculator-key subject-key" key={name} data-subject={name} aria-label={name} title={name} aria-pressed={subject===name} onClick={()=>selectSubject(name)}><span className="key-name">{short}</span></button>)}</div>

  {subject!=='Mathematik'&&subject!=='Deutsch'&&!subjectDiagram&&<div className="tafelwerk-catalog">
   <h1 className="deutsch-category-title">{subject}</h1>
   <div className="tafelwerk-lesson-grid subject-topic-grid" aria-label={`${subject}themen`}>{subjectDiagrams.filter(item=>item.subject===subject as DiagramSubject).map(item=><button className="tafelwerk-lesson-choice" data-lesson={item.id} key={item.id} onClick={()=>{lastLessonId.current=item.id;setVisionMode(false);setSubjectDiagram(item);}}><span>{item.title}</span><ChevronRight size={18}/></button>)}{subject==='Biologie'&&<button className="tafelwerk-lesson-choice" data-lesson="bio-sehvorgang" onClick={()=>{setVisionMode(true);setSubjectDiagram(subjectDiagrams.find(item=>item.id==='bio-auge')!);}}><span>Sehvorgang</span><ChevronRight size={18}/></button>}</div>
  </div>}
  {subjectDiagram&&<section className={`subject-reference-page ${(biologyBoards[subjectDiagram.id]||matchingSubjectBoards[subjectDiagram.id])?'bio-eye-reference':''}`} aria-labelledby={`${subjectDiagram.id}-title`}>
   <h1 ref={headingRef} tabIndex={-1} id={`${subjectDiagram.id}-title`}>{visionMode?'Sehvorgang':subjectDiagram.title}</h1>
   {biologyBoards[subjectDiagram.id]||matchingSubjectBoards[subjectDiagram.id]?<BiologyHotspots diagram={biologyBoards[subjectDiagram.id]??matchingSubjectBoards[subjectDiagram.id]} vision={visionMode}/>:<SubjectDiagram diagram={subjectDiagram}/>}
   {!biologyBoards[subjectDiagram.id]&&!matchingSubjectBoards[subjectDiagram.id]&&<p>{subjectDiagram.summary}</p>}
   {subjectDiagram.items&&<ol className="subject-state-list">{subjectDiagram.items.map(item=><li key={item.name}><strong>{item.name}</strong> · {item.capital}</li>)}</ol>}
   {subjectDiagram.source&&<a className="subject-source" href={subjectDiagram.source} target="_blank" rel="noreferrer">Karte: © BKG 2026 · dl-de/by-2-0 · vereinfacht</a>}
  </section>}

  {subject==='Deutsch'&&!germanLesson&&<>
   <div className="tafelwerk-catalog">
    <div className="tafelwerk-area-grid deutsch-area-grid" aria-label="Deutschbereiche">{germanCategories.map(item=><button className="tafelwerk-area" key={item.id} aria-pressed={germanCategory===item.id} onClick={()=>setGermanCategory(item.id)}>{item.title}</button>)}</div>
    <h1 className="deutsch-category-title">{germanCategories.find(item=>item.id===germanCategory)?.title}</h1>
    <div className="tafelwerk-lesson-grid deutsch-topic-grid" aria-label="Deutschthemen">{germanLessons.filter(item=>item.category===germanCategory).map(item=><button className="tafelwerk-lesson-choice" data-lesson={item.id} aria-label={item.title} key={item.id} onClick={()=>{lastLessonId.current=item.id;setGermanLesson(item);}}><span>{item.title}</span></button>)}</div>
   </div>
  </>}

  {subject==='Deutsch'&&germanLesson&&<>
   <section className={`deutsch-reference-page ${germanLesson.id==='DEU-01'?'deutsch-word-types':''} ${Number(germanLesson.id.slice(4))>=7?'deutsch-exam-page':''}`} aria-labelledby={`${germanLesson.id}-title`}>
    <header className="deutsch-sheet-head"><h1 ref={headingRef} tabIndex={-1} id={`${germanLesson.id}-title`}>{germanLesson.title}</h1></header>
    <div className="deutsch-reference-list">{germanLesson.items.map(part=><article className="deutsch-reference-item" key={part.term}>
     <p className="deutsch-reference-example">{part.emphasis&&part.example.includes(part.emphasis)?<>{part.example.slice(0,part.example.indexOf(part.emphasis))}<strong className="deutsch-focus">{part.emphasis}</strong>{part.example.slice(part.example.indexOf(part.emphasis)+part.emphasis.length)}</>:part.example}</p>
     <div className="deutsch-reference-caption"><h2>{part.term}</h2><p>{part.note}</p></div>
    </article>)}</div>
   </section>
  </>}

  {subject==='Mathematik'&&!lesson&&<>
   <div className="tafelwerk-catalog">
    <div className="tafelwerk-area-grid" aria-label="Themenbereiche">{categories.map(item=><button className="tafelwerk-area" key={item.id} aria-label={item.title} aria-pressed={category===item.id} onClick={()=>setCategory(item.id)}><span className="tafelwerk-area-symbol" aria-hidden="true"><TafelSymbol value={item.icon}/></span><span>{categoryLabels[item.id]??item.title}</span></button>)}</div>
    <div className={`tafelwerk-lesson-grid ${category==='geometrie'?'tafelwerk-geometry-grid':''}`} aria-label="Einzelthemen">{lessons.filter(item=>item.category===category).map(item=><button className="tafelwerk-lesson-choice" data-lesson={item.id} key={item.id} onClick={()=>openLesson(item)}><span className="tafelwerk-lesson-symbol" aria-hidden="true"><TafelSymbol value={item.symbol}/></span><span>{item.title}</span><ChevronRight size={18}/></button>)}</div>
   </div>
  </>}

  {lesson&&current&&<>
   <div className="tafelwerk-detail">
   <section className="tafelwerk-board" aria-label="Mathematische Tafel" aria-live="polite">
    <div className="tafelwerk-board-head"><h1 ref={headingRef} tabIndex={-1}>{current.headline}</h1>{lesson.steps.length>1&&<span className="tafelwerk-step-count">{stepIndex+1} / {lesson.steps.length}</span>}</div>
   <div className="tafelwerk-board-body">
     {current.formula&&current.visual?.type!=='equation'&&!['long-multiplication','long-multiplication-grid','long-division-grid','long-addition','math-stack'].includes(current.visual?.type)&&<div className={`tafelwerk-formula ${current.formula.replace(/<[^>]+>/g,'').length>28?'tafelwerk-formula-small':''}`} dangerouslySetInnerHTML={{__html:formatFractions(current.formula)}}/>}
     {current.sub&&<p className="tafelwerk-subline">{current.sub}</p>}
     {current.visual&&<div className="tafelwerk-visual" dangerouslySetInnerHTML={{__html:renderVisual(current.visual)}}/>}
    </div>
    {lesson.steps.length>1&&<div className="tafelwerk-progress" aria-label="Fortschritt durch die Lektion">{lesson.steps.map((item,index)=><button key={index} className={index===stepIndex?'current':index<stepIndex?'past':''} aria-label={`Schritt ${index+1} von ${lesson.steps.length}`} aria-current={index===stepIndex?'step':undefined} title={item.headline} onClick={()=>setStepIndex(index)}/>)}</div>}
   </section>
   <p className="tafelwerk-explanation" key={`${lesson.id}-${stepIndex}`} aria-live="polite">{current.explanation}</p>
   {lesson.steps.length>1&&<div className="tafelwerk-step-controls"><button className="small-button" disabled={stepIndex===0} onClick={()=>setStepIndex(index=>Math.max(0,index-1))}><ChevronLeft size={18}/>Zurück</button><button className="primary" onClick={()=>stepIndex===lesson.steps.length-1?showLessons():setStepIndex(index=>index+1)}>{stepIndex===lesson.steps.length-1?'Zur Themenliste':'Weiter'}<ChevronRight size={18}/></button></div>}
   </div>
  </>}
 </section>{help&&<LearningBoxHelp onClose={()=>setHelp(false)} title="Das Tafelwerk" label="Tafelwerk-Hilfe schließen" paragraphs={['Wähle oben ein Fach und darunter eine Rubrik. Ein Themenbutton öffnet die zugehörige Nachschlagetafel.','Die Fächer bleiben sichtbar. Tippe erneut auf das aktuelle Fach, um zur Themenauswahl zurückzukehren. Ein anderes Fach wechselst du direkt an.','Die Tafeln erklären Regeln und Beispiele. Einige Biologietafeln kannst du auch als Zuordnung üben. Sie verändern deinen Lernstand nicht und sind auch offline verfügbar.']}/>}</>;
}

