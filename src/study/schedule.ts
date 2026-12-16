import type {Card,UserData} from '../lib/schema';
export const cardDay=86_400_000;
// Index 0 is the learning compartment; later intervals count local calendar days.
export const cardIntervals=[0,1,4,14] as const;
type Review=UserData['study']['reviews'][string];
export function dayStart(time:number){const d=new Date(time);d.setHours(0,0,0,0);return d.getTime();}
export function addCalendarDays(time:number,days:number){const d=new Date(dayStart(time));d.setDate(d.getDate()+days);return d.getTime();}
export function migrateReview(review:Review):Review {
 if(review.scheduleVersion===2)return review;
 const box=Math.min(3,review.box),scheduled=box===0?0:addCalendarDays(review.lastRated,cardIntervals[box]);
 return {...review,box,due:box===0?0:Math.max(0,Math.min(dayStart(review.due),scheduled)),scheduleVersion:2};
}
export function cardMastered(review:Review|undefined){return Boolean(review&&migrateReview(review).box===3);}
export function cardDeadline(review:Review){return migrateReview(review).due;}
export function cardDue(review:Review|undefined,now:number){return !review||cardDeadline(review)<=now;}
export function cardSchedule(data:UserData,cards:Card[],now=Date.now()){
 const reviews=cards.map(c=>data.study.reviews[c.id]),mastered=reviews.filter(cardMastered).length,due=reviews.filter(r=>cardDue(r,now)).length;
 return {due,mastered,total:cards.length,complete:cards.length>0&&due===0};
}
export function compareCardDifficulty(a:Review,b:Review){const missesA=a.attempts-a.known,missesB=b.attempts-b.known;return missesB/Math.max(1,b.attempts)-missesA/Math.max(1,a.attempts)||missesB-missesA;}
