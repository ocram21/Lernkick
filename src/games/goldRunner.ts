import {z} from 'zod';
/** Level numbers are one-based; no scores or changes to existing game progress. */
export const goldRunnerProgressSchema=z.object({current:z.number().int().min(1).max(100),completed:z.array(z.number().int().min(1).max(100)).max(100).refine(a=>new Set(a).size===a.length)});
export type GoldRunnerProgress=z.infer<typeof goldRunnerProgressSchema>;
