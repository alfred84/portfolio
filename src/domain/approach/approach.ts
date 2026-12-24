import { z } from 'zod';

export const APPROACH_TOPICS = [
  'architecture',
  'quality',
  'methodology',
  'security-accessibility',
] as const;

export const approachSchema = z.never();

export interface Statement {
  readonly text: string;
  readonly evidence?: string;
}

export type ApproachTopic = (typeof APPROACH_TOPICS)[number];

export type Approach = Readonly<Record<ApproachTopic, readonly Statement[]>> & {
  readonly needsReview?: boolean;
};
