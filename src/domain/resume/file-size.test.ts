import { describe, expect, it } from 'vitest';
import { formatFileSize } from './file-size';

describe('formatFileSize', () => {
  it('RS-03: states a size under one kilobyte in bytes', () => {
    expect(formatFileSize(512)).toBe('512 B');
  });

  it('RS-03: states a larger size in whole kilobytes', () => {
    expect(formatFileSize(245760)).toBe('240 KB');
  });
});
