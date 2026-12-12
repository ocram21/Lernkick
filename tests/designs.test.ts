import {describe,it,expect} from 'vitest';
import {selectedDesign,designSettings,designs} from '../src/design/themes';
import {dataSchema,emptyData} from '../src/lib/schema';
import {migrateData} from '../src/learning/migration';
describe('Calculator design compatibility',()=>{
 it('adopts the old Pink switch and leaves old theme values readable',()=>{for(const pink of [false,true]){const data=emptyData();data.settings.pink=pink;expect(selectedDesign(dataSchema.parse(data).settings)).toBe(pink?'pink':'klassik');expect(selectedDesign(migrateData(data).settings)).toBe(pink?'pink':'klassik');}expect(designs.map(d=>d.name)).toEqual(['Klassik','Pink','Aluminium','Retro']);});
 it('stores exactly one of four designs and keeps all other settings and progress',()=>{for(const {id} of designs){const old=emptyData(),next={...old,settings:designSettings(old.settings,id)};expect(next.settings.pink).toBe(id==='pink');expect(selectedDesign(dataSchema.parse(next).settings)).toBe(id);expect(next.settings.compact).toBe(old.settings.compact);expect({...next,settings:old.settings}).toEqual(old);}expect(selectedDesign({design:'retro',pink:true})).toBe('retro');expect(dataSchema.safeParse({...emptyData(),settings:{...emptyData().settings,design:'unknown'}}).success).toBe(false);});
});
