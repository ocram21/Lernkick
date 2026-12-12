import {z} from 'zod';
export const designSchema=z.enum(['klassik','pink','aluminium','retro']);
export type Design=z.infer<typeof designSchema>;
export const designs=[
 {id:'klassik',name:'Klassik',description:'Graphit, blaue Tasten und orange Akzente'},
 {id:'pink',name:'Pink',description:'Dunkles Gehäuse mit kräftigen pinken Tasten'},
 {id:'aluminium',name:'Aluminium',description:'Gebürstetes Metall und Tasten in Petrol'},
 {id:'retro',name:'Retro',description:'Vergilbtes Elfenbein, Altrosa und Pflaume'}
] as const;
/** The optional field deliberately preserves imports from the former Pink switch. */
export function selectedDesign(settings:{design?:Design;pink?:boolean}):Design{return settings.design??(settings.pink?'pink':'klassik');}
export function designSettings<T extends {pink:boolean;design?:Design}>(settings:T,design:Design):T{return {...settings,design,pink:design==='pink'};}
export function applyDesign(settings:{design?:Design;pink?:boolean}){
 const design=selectedDesign(settings),root=document.documentElement;root.dataset.design=design;root.dataset.pink=String(design==='pink');root.dataset.theme='retro-tech';
}
