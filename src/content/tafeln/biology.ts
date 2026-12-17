const eye=new URL('../../assets/tafeln/auge.webp',import.meta.url).href;
const ear=new URL('../../assets/tafeln/ohr.webp',import.meta.url).href;
const digestion=new URL('../../assets/tafeln/verdauung.webp',import.meta.url).href;
import {additionalBiologyBoards} from './biology-additional';
import manifest from './import-manifest.json' with {type:'json'};
import type {InteractiveDiagramData} from '../../components/InteractiveDiagram';
const candidates:Record<string,InteractiveDiagramData>={
 'bio-auge':{id:'bio-auge',title:'Das Auge im Querschnitt',subject:'Biologie',image:eye,width:800,height:800,points:[
  {id:'linse',name:'Linse',target:[.255,.50],marker:[.36,.35]},
  {id:'iris',name:'Regenbogenhaut (Iris)',target:[.16,.41],marker:[.08,.35]},
  {id:'hornhaut',name:'Hornhaut',target:[.055,.33],marker:[.08,.08]},
  {id:'pupille',name:'Pupille',target:[.18,.52],marker:[.08,.65]},
  {id:'kammer',name:'Augenkammern mit Kammerflüssigkeit',target:[.11,.43],marker:[.35,.65]},
  {id:'ziliar',name:'Ziliarmuskel',target:[.28,.22],marker:[.35,.08]},
  {id:'aderhaut',name:'Aderhaut',target:[.68,.105],marker:[.65,.08]},
  {id:'glas',name:'Glaskörper',target:[.54,.48],marker:[.65,.35]},
  {id:'netzhaut',name:'Netzhaut',target:[.76,.20],marker:[.92,.08]},
  {id:'lederhaut',name:'Lederhaut',target:[.88,.30],marker:[.92,.35]},
  {id:'sehnerv',name:'Sehnerv',target:[.91,.68],marker:[.92,.92]},
  {id:'blind',name:'Blinder Fleck',target:[.78,.65],marker:[.65,.92]},
  {id:'gelb',name:'Gelber Fleck',target:[.79,.46],marker:[.92,.65]}
 ]},
 'bio-ohr':{id:'bio-ohr',title:'Das Ohr im Querschnitt',subject:'Biologie',image:ear,width:800,height:800,points:[
  {id:'muschel',name:'Ohrmuschel',target:[.1,.38],marker:[.08,.08]},
  {id:'gang',name:'Gehörgang',target:[.28,.51],marker:[.35,.35]},
  {id:'knoechelchen',name:'Gehörknöchelchen',target:[.51,.44],marker:[.35,.08]},
  {id:'trommelfell',name:'Trommelfell',target:[.45,.52],marker:[.35,.65]},
  {id:'bogen',name:'Bogengänge',target:[.68,.33],marker:[.65,.08]},
  {id:'hoernerv',name:'Hörnerv',target:[.91,.43],marker:[.92,.08]},
  {id:'vorhof',name:'Vorhof',target:[.67,.47],marker:[.65,.35]},
  {id:'schnecke',name:'Gehörschnecke',target:[.79,.54],marker:[.92,.35]},
  {id:'trompete',name:'Ohrtrompete',target:[.72,.73],marker:[.92,.92]},
  {id:'aussen',name:'Außenohr',target:[.15,.49],marker:[.08,.65]},
  {id:'mittel',name:'Mittelohr',target:[.54,.56],marker:[.35,.92]},
  {id:'innen',name:'Innenohr',target:[.77,.43],marker:[.65,.92]}
 ]},
 'bio-verdauung':{id:'bio-verdauung',title:'Die Verdauungsorgane',subject:'Biologie',image:digestion,width:800,height:800,points:[
  {id:'mund',name:'Mundhöhle',target:[.39,.16],marker:[.08,.08]},
  {id:'speichel',name:'Speicheldrüsen',target:[.5,.15],marker:[.65,.08]},
  {id:'speiseroehre',name:'Speiseröhre',target:[.49,.34],marker:[.35,.35]},
  {id:'magen',name:'Magen',target:[.57,.51],marker:[.92,.35]},
  {id:'leber',name:'Leber mit Gallenblase',target:[.39,.51],marker:[.08,.35]},
  {id:'bauchspeichel',name:'Bauchspeicheldrüse',target:[.49,.60],marker:[.65,.35]},
  {id:'zwoelf',name:'Zwölffingerdarm',target:[.40,.58],marker:[.35,.65]},
  {id:'duenn',name:'Dünndarm',target:[.50,.77],marker:[.65,.65]},
  {id:'dick',name:'Dickdarm',target:[.62,.76],marker:[.92,.65]},
  {id:'blind',name:'Blinddarm mit Wurmfortsatz',target:[.36,.86],marker:[.08,.92]},
  {id:'mast',name:'Mastdarm mit After',target:[.48,.93],marker:[.65,.92]}
 ]}
};

// Changed or new reference images remain on the existing board until reviewed.
export const biologyBoards={...Object.fromEntries(Object.entries(candidates).filter(([id])=>manifest.sources.some(source=>source.boardId===id&&source.status==='imported'))),...additionalBiologyBoards};
