import { z } from 'zod';

/** Facts of the author that appear in the hero. */
export const profileSchema = z.never();

export interface Profile {
  readonly title: string;
  readonly valueProposition: string;
}
