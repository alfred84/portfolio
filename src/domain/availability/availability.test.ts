import { describe, expect, it } from 'vitest';
import { availabilitySchema } from './availability';

const valid = {
  status: 'open',
  remote: true,
  timeZone: 'America/Bogota',
  engagementTypes: ['full-time'],
};

const problemsOf = (value: unknown) =>
  availabilitySchema.safeParse(value).error?.issues.map((issue) => issue.path.join('.')) ?? [];

describe('availabilitySchema', () => {
  it.each(['open', 'selective', 'unavailable'])('AV-02: accepts the status %s', (status) => {
    expect(problemsOf({ ...valid, status })).toEqual([]);
  });

  it('AV-02: rejects any other status', () => {
    expect(problemsOf({ ...valid, status: 'busy' })).toEqual(['status']);
  });

  it('AV-01: rejects a time zone that is not a valid IANA name', () => {
    expect(problemsOf({ ...valid, timeZone: 'America/Atlantis' })).toEqual(['timeZone']);
  });

  it('AV-01: accepts a marked placeholder as the time zone', () => {
    expect(problemsOf({ ...valid, timeZone: 'TODO(me): IANA time zone' })).toEqual([]);
  });

  it.each(['open', 'selective'])('AV-01: %s needs at least one engagement type', (status) => {
    expect(problemsOf({ ...valid, status, engagementTypes: [] })).toEqual(['engagementTypes']);
  });

  it('AV-01: unavailable needs no engagement type', () => {
    expect(problemsOf({ ...valid, status: 'unavailable', engagementTypes: [] })).toEqual([]);
  });
});
