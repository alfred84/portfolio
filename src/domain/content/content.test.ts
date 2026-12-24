import { describe, expect, it } from 'vitest';
import { z } from 'zod';
import { parseContent } from './parse-content';
import { isPlaceholder } from './placeholder';

describe('isPlaceholder', () => {
  it('recognizes a marked value and nothing else', () => {
    expect(isPlaceholder('TODO(me): public email')).toBe(true);
    expect(isPlaceholder('Reduced load time by TODO(me): percent')).toBe(true);
    expect(isPlaceholder('A to-do application for teams')).toBe(false);
  });
});

describe('parseContent', () => {
  const schema = z.object({ title: z.string(), tags: z.array(z.string()) });

  it('returns the typed value', () => {
    expect(parseContent(schema, { title: 'A', tags: [] }, 'a.mdx')).toEqual({
      title: 'A',
      tags: [],
    });
  });

  it('names the file and every invalid field', () => {
    const parse = () => parseContent(schema, { tags: ['x', 1] }, 'content/en/projects/a.mdx');

    expect(parse).toThrow(/content\/en\/projects\/a\.mdx/);
    expect(parse).toThrow(/title: /);
    expect(parse).toThrow(/tags\.1: /);
  });
});
