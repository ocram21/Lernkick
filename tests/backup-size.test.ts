import {test,expect} from 'vitest';
import {emptyData} from '../src/lib/schema';
import {readBackup,backupLimit} from '../src/lib/storage';
test('Unicode-Sicherung mit erlaubten Karten bleibt oberhalb der alten 5-MB-Grenze importierbar',()=>{const data=emptyData();data.cards=Array.from({length:2000},(_,i)=>({id:`unicode-${i}`,subject:'math' as const,rubric:'arithmetic' as const,front:'ä'.repeat(500),back:'ä'.repeat(1000)}));const text=JSON.stringify(data);expect(new TextEncoder().encode(text).length).toBeGreaterThan(5_000_000);expect(new TextEncoder().encode(text).length).toBeLessThan(backupLimit);expect(readBackup(text).cards).toHaveLength(2000);});
