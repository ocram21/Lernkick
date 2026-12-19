import type {InteractiveDiagramData,DiagramPoint} from '../../components/InteractiveDiagram';
const asset=(name:string)=>new URL(`../../assets/tafeln/sachfaecher/${name}.svg`,import.meta.url).href;
const board=(id:string,title:string,subject:'Geographie'|'Sozialkunde',image:string,items:[string,string,[number,number]][]):InteractiveDiagramData=>({id,title,subject,image:asset(image),width:800,height:800,points:items.map(([id,name,target]):DiagramPoint=>({id,name,target,marker:target}))});
export const matchingSubjectBoards:Record<string,InteractiveDiagramData>={
 'geo-wasser':board('geo-wasser','Der Wasserkreislauf','Geographie','wasser',[
  ['sonne','Sonne',[.1375,.125]],['meer','Meer',[.16,.83]],['verdunstung','Verdunstung',[.21,.48]],['wolke','Wolke (Kondensation)',[.67,.16]],['regen','Niederschlag',[.65,.28]],['fluss','Fluss',[.49,.62]],['versickerung','Versickerung',[.85,.75]],['grundwasser','Grundwasser',[.55,.9]]]),
 'geo-koordinaten':board('geo-koordinaten','Gradnetz der Erde','Geographie','gradnetz',[
  ['nord','Nordpol',[.5,.15]],['sued','Südpol',[.5,.85]],['aequator','Äquator',[.21,.5]],['breite','Breitengrad',[.32,.42]],['laenge','Längengrad',[.38,.29]],['ort','Ort',[.604,.398]]]),
 'geo-platten':board('geo-platten','Plattentektonik','Geographie','platten',[
  ['kruste','Erdplatten',[.24,.36]],['grenze','Plattengrenze',[.5,.46]],['magma','Aufsteigendes Magma',[.5,.63]],['bewegung','Bewegungsrichtung',[.2,.194]]]),
 'soc-gewalten':board('soc-gewalten','Gewaltenteilung','Sozialkunde','gewalten',[
  ['legislative','Legislative (Parlament)',[.225,.53]],['exekutive','Exekutive (Regierung)',[.5,.53]],['judikative','Judikative (Gerichte)',[.81,.53]]]),
 'soc-sozialversicherung':board('soc-sozialversicherung','Sozialversicherung','Sozialkunde','sozialversicherung',[
  ['krank','Krankenversicherung',[.2125,.2625]],['pflege','Pflegeversicherung',[.5,.2625]],['rente','Rentenversicherung',[.7875,.2625]],['unfall','Unfallversicherung',[.356,.6875]],['arbeitslos','Arbeitslosenversicherung',[.644,.6875]]])
};
