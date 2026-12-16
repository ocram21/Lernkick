import {recoverArcade} from '../games/arcadeRecovery';
import {interruptBosses} from '../learning/statistics';
import {recoverNBack} from '../learning/nback';
import { openDB } from 'idb';
import { dataSchema, emptyData, type UserData } from './schema';
import { journeySchema, newJourney,upgradeStrength } from '../learning/journey';
import { migrateData } from '../learning/migration';
function snapshot(value: unknown): string | undefined { return JSON.stringify(value, (_key, item) => item && typeof item === 'object' && !Array.isArray(item) ? Object.fromEntries(Object.keys(item).sort().map(key => [key, item[key]])) : item); }
let expectedSnapshot: string | undefined;
let loaded = false;
const db = () => openDB('lernkick', 1, { upgrade(database) { database.createObjectStore('user'); } });
export const storageEpoch='cards-2026-10-28';
export async function loadData(): Promise<UserData> {
    const database = await db(), tx = database.transaction('user', 'readwrite');
    const reset=await tx.store.get('storage.epoch')!==storageEpoch;
    if(reset){await tx.store.clear();await tx.store.put(storageEpoch,'storage.epoch');}
    const value = await tx.store.get('data');
    if (value === undefined) {
        const next = { ...emptyData(), journey: newJourney(emptyData().scores) };
        await tx.store.put(next, 'data');
        await tx.store.put(next.journey, 'journey.current');
        await tx.store.put({profileId:next.journey.profileId,puzzle:next.puzzle},'arcade.current');
        await tx.done;
        if(reset)try{localStorage.removeItem('lernkick.nback.round.v1');}catch{/* The canonical fresh profile is already saved. */}
        expectedSnapshot = snapshot(next);
        loaded = true;
        return next;
    }
    if(value.version!==7&&await tx.store.get('backup.before-v7')===undefined)await tx.store.put(value,'backup.before-v7');
    if(value.version===7&&(!value.puzzle||!value.puzzle.rounds)&&await tx.store.get('backup.before-arcade')===undefined)await tx.store.put(value,'backup.before-arcade');
    if(Object.values(value.study?.reviews??{}).some((review:any)=>review?.scheduleVersion!==2)&&await tx.store.get('backup.before-four-card-stages')===undefined)await tx.store.put(value,'backup.before-four-card-stages');
    let migrated = migrateData(value);
    if(!value.puzzle?.rounds||!Object.hasOwn(value.puzzle,'code'))migrated=recoverArcade(migrated,await tx.store.get('arcade.current'));
    const sidecar = await tx.store.get('journey.current');
    const recovered = upgradeStrength(migrated.journey ?? (sidecar === undefined ? newJourney(migrated.scores) : journeySchema.parse(sidecar)));
    let savedNBack:unknown;try{savedNBack=JSON.parse(localStorage.getItem('lernkick.nback.round.v1')??'null');}catch{/* Keep the canonical progress if the old session is unavailable. */}
    const next = { ...migrated,nback:recoverNBack(migrated.nback,savedNBack), journey: { ...recovered, statistics:interruptBosses(recovered.statistics), totalPoints: Math.max(recovered.totalPoints, Object.values(migrated.scores).reduce((a, b) => a + b, 0)) } };
    dataSchema.parse(next);
    if (snapshot(value) !== snapshot(next)) {
        if (await tx.store.get('backup.before-journey') === undefined)
            await tx.store.put(value, 'backup.before-journey');
        await tx.store.put(next, 'data');
    }
    await tx.store.put(next.journey, 'journey.current');
    await tx.store.put({profileId:next.journey.profileId,puzzle:next.puzzle},'arcade.current');
    await tx.done;
    expectedSnapshot = snapshot(next);
    loaded = true;
    return next;
}
export async function saveData(data: UserData) {
    const next = dataSchema.parse(data), database = await db(), tx = database.transaction('user', 'readwrite'), current = await tx.store.get('data');
    if (loaded && snapshot(current) !== expectedSnapshot) {
        tx.abort();
        await tx.done.catch(() => { });
        throw new Error('Der Lernstand wurde in einem anderen Fenster geändert. Bitte sichere deine Daten und lade neu.');
    }
    await tx.store.put(next, 'data');
    if(next.journey){await tx.store.put(next.journey, 'journey.current');await tx.store.put({profileId:next.journey.profileId,puzzle:next.puzzle},'arcade.current');}
    await tx.done;
    expectedSnapshot = snapshot(next);
    loaded = true;
}
export const backupLimit = 50_000_000;
export async function backupBeforeImport() {
 const database=await db(),tx=database.transaction('user','readwrite'),value=await tx.store.get('data');
 if(value!==undefined)await tx.store.put(value,`backup.import.${Date.now()}`);
 const keys=(await tx.store.getAllKeys()).filter(k=>String(k).startsWith('backup.import.')).sort();
 for(const key of keys.slice(0,-3))await tx.store.delete(key);
 await tx.done;
}
export async function readRecoveryBackup() {
 const database=await db(),keys=(await database.getAllKeys('user')).filter(k=>String(k).startsWith('backup.')).sort();
 const key=keys.filter(k=>String(k).startsWith('backup.import.')).at(-1)??keys.at(-1);
 if(!key)throw new Error('Noch keine Vorher-Sicherung vorhanden.');
 return database.get('user',key);
}
export async function readRawData(){const database=await db();return database.get('user','data');}
export async function restoreData(data:UserData){
 const next=dataSchema.parse(data);await backupBeforeImport();
 const database=await db(),tx=database.transaction('user','readwrite');
 await tx.store.put(next,'data');await tx.store.put(next.journey,'journey.current');
 await tx.store.put({profileId:next.journey?.profileId,puzzle:next.puzzle},'arcade.current');
 await tx.done;expectedSnapshot=snapshot(next);loaded=true;
}
export function readBackup(text:string):UserData{
 if(new TextEncoder().encode(text).byteLength>backupLimit)throw new Error('Die Datei ist zu groß (maximal 50 MB).');
 return migrateData(JSON.parse(text));
}
