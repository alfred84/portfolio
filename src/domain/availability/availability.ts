import { z } from 'zod';
import { orPlaceholder } from '../content/placeholder';

const ianaTimeZone = z.string().refine(
  (timeZone) => {
    try {
      new Intl.DateTimeFormat('en', { timeZone });
      return true;
    } catch {
      return false;
    }
  },
  { error: 'must be an IANA time zone such as "Europe/Madrid"' },
);

export const availabilitySchema = z
  .strictObject({
    status: z.enum(['open', 'selective', 'unavailable']),
    remote: z.boolean(),
    timeZone: orPlaceholder(ianaTimeZone),
    engagementTypes: z.array(z.enum(['full-time', 'contract', 'collaboration'])),
  })
  .refine(({ status, engagementTypes }) => status === 'unavailable' || engagementTypes.length > 0, {
    path: ['engagementTypes'],
    error: 'needs at least one type unless the status is "unavailable"',
  });

export type Availability = z.infer<typeof availabilitySchema>;
