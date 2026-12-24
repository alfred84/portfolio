import { describe, expect, it } from 'vitest';
import { selectResumeFile } from './select-resume-file';

const english = { path: '/resume-en.pdf', fileName: 'Ada-Example-Resume.pdf' };
const spanish = { path: '/resume-es.pdf', fileName: 'Ada-Example-CV.pdf' };

describe('selectResumeFile', () => {
  it('RS-02: gives the English file on the English page', () => {
    expect(selectResumeFile('en', { en: english, es: spanish })).toEqual({
      ...english,
      language: 'en',
    });
  });

  it('RS-02: prefers the Spanish file on the Spanish page', () => {
    expect(selectResumeFile('es', { en: english, es: spanish })).toEqual({
      ...spanish,
      language: 'es',
    });
  });

  it('RS-02: falls back to the English file on the Spanish page', () => {
    expect(selectResumeFile('es', { en: english })).toEqual({ ...english, language: 'en' });
  });

  it('RS-05: returns nothing when no file is configured', () => {
    expect(selectResumeFile('en', undefined)).toBeUndefined();
  });

  it('RS-05: returns nothing when the English page has only a Spanish file', () => {
    expect(selectResumeFile('en', { es: spanish })).toBeUndefined();
  });
});
