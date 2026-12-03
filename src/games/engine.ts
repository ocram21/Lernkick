import type { UserData } from '../lib/schema';
import terms from '../content/hangman.json' with {type:'json'};
import type {Difficulty}from'../activities/schema';
export const alphabet=[...'ABCDEFGHIJKLMNOPQRSTUVWXYZÄÖÜß'];
export const maxMisses=10;
export type Term={id:string;word:string;answer:string;hint:string;extra?:string;level?:Difficulty};
/** Case folding preserves German letters as individual characters, including ß/ẞ. */
export function letters(word:string){return [...word].map(letter=>letter==='ß'||letter==='ẞ'?'ß':letter.toLocaleUpperCase('de')).join('');}
export function addGuess(guessed:string[],input:string):string[]{
 const letter=letters(input);return !alphabet.includes(letter)||guessed.includes(letter)?guessed:[...guessed,letter];
}
export function hangmanState(answer:string,guessed:string[]){
 const word=letters(answer),unique=[...new Set(guessed.map(letters).filter(letter=>alphabet.includes(letter)))];
 const misses=Math.min(maxMisses,unique.filter(letter=>!word.includes(letter)).length);
 return {misses,remaining:maxMisses-misses,won:misses<maxMisses&&Boolean(word)&&[...word].every(letter=>unique.includes(letter)),lost:misses===maxMisses};
}
export function gameTerms(_data:UserData,level:Difficulty='normal',includeArchived=false):Term[]{
 return terms.filter(term=>term.level===level&&(includeArchived||!term.archived)).map(term=>({...term,level:term.level as Difficulty,answer:letters(term.word)}));
}

/** Prefer unseen words, then the longest absent; use play counts only to break ties. */
export function nextHangmanTerm(data:UserData,level:Difficulty='normal',random:()=>number=Math.random):Term{
 const all=[...gameTerms(data,'normal',true),...gameTerms(data,'hard',true)],history=new Map<string,{attempts:number;at:number}>();
 for(const term of all){const result=data.activities.hangman.results[term.id];if(!result)continue;const previous=history.get(term.answer);history.set(term.answer,{attempts:(previous?.attempts??0)+result.attempts,at:Math.max(previous?.at??0,result.at)});}
 const last=all.find(term=>term.id===data.activities.hangman.session?.termId)?.answer;
 const pool=gameTerms(data,level),different=pool.filter(term=>term.answer!==last),choices=different.length?different:pool;
 if(!choices.length)throw new Error('Für diese Stufe fehlen Galgenraten-Begriffe.');
 const unseen=choices.filter(term=>!(history.get(term.answer)?.attempts)),eligible=unseen.length?unseen:choices;
 const oldest=Math.min(...eligible.map(term=>history.get(term.answer)?.at??0));
 const absent=eligible.filter(term=>(history.get(term.answer)?.at??0)===oldest);
 const count=Math.min(...absent.map(term=>history.get(term.answer)?.attempts??0)),candidates=absent.filter(term=>(history.get(term.answer)?.attempts??0)===count);
 const value=random();if(!Number.isFinite(value)||value<0||value>=1)throw new Error('Ungültige Zufallsquelle');
 return candidates[Math.floor(value*candidates.length)];
}
