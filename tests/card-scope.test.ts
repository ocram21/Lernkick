import {it,expect} from 'vitest';
import {createHash} from 'node:crypto';
import {standardCards} from '../src/study/cards';
import plan from '../docs/KARTENZIELE-BEDARF-2026-10-28.json';
import {readFileSync} from 'node:fs';
it('erhält nach der freigegebenen Sprachüberarbeitung Karten-IDs, Fächer und Rubriken',()=>{
 expect(createHash('sha256').update(JSON.stringify(standardCards.slice(0,758).map(c=>[c.id,c.subject]))).digest('hex')).toBe('152fd0527499f2321fc10646ab74a1fc669811759e45084451433547efc0ea82');
 expect(createHash('sha256').update(JSON.stringify(standardCards.map(c=>[c.id,c.subject]))).digest('hex')).toBe('b34768201b8294c6b8fdc14a1d5dc7fbb5071e7ab6c6fd3d99111cc4d76fcfe5');
 expect(standardCards).toHaveLength(1216);
 for(const item of plan.items)expect(standardCards.filter(c=>c.rubric===item.rubric)).toHaveLength(item.target);
 expect(new Set(plan.items.map(i=>i.target)).size).toBeGreaterThan(8);
 expect(JSON.parse(readFileSync('public/release.json','utf8')).storageEpoch).toBe('cards-2026-10-28');
});
