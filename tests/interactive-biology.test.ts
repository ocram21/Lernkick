import {describe,it,expect} from 'vitest';
import {biologyBoards} from '../src/content/tafeln/biology';
import manifest from '../src/content/tafeln/import-manifest.json';
describe('Interaktive Biologietafeln',()=>{
 for(const source of manifest.sources)it(`${source.title}: alle Begriffe und getrennte, gültige Zielpunkte`,()=>{const board=biologyBoards[source.boardId!];expect(board).toBeDefined();expect(board.points.map(point=>point.name)).toEqual(source.terms.map(term=>term==='Regenbogenhaut'?'Regenbogenhaut (Iris)':term[0].toLocaleUpperCase('de')+term.slice(1)));expect(new Set(board.points.map(point=>point.id)).size).toBe(board.points.length);for(const p of board.points)for(const value of [...p.target,...p.marker])expect(value).toBeGreaterThanOrEqual(0),expect(value).toBeLessThanOrEqual(1);for(const [i,p] of board.points.entries())for(const q of board.points.slice(i+1))expect(Math.abs(p.marker[0]-q.marker[0])>=.16||Math.abs(p.marker[1]-q.marker[1])>=.16).toBe(true);});
});
