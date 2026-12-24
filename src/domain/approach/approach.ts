import { z } from 'zod';
import { orPlaceholder } from '../content/placeholder';

export const APPROACH_TOPICS = [
  'architecture',
  'quality',
  'methodology',
  'security-accessibility',
] as const;

const statementSchema = z.strictObject({
  text: orPlaceholder(z.string().min(1).max(160)),
  evidence: z.string().min(1).optional(),
});

const topic = z.array(statementSchema).min(2).max(4);

export const approachSchema = z.strictObject({
  architecture: topic,
  quality: topic,
  methodology: topic,
  'security-accessibility': topic,
  needsReview: z.boolean().optional(),
});

export type Statement = z.infer<typeof statementSchema>;
export type ApproachTopic = (typeof APPROACH_TOPICS)[number];
export type Approach = z.infer<typeof approachSchema>;
