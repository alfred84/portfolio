export interface ProjectBody {
  readonly challenge?: string;
  readonly solution?: string;
  readonly architecture?: string;
}

const HEADINGS = {
  Challenge: 'challenge',
  Solution: 'solution',
  Architecture: 'architecture',
} as const;

function sectionText(lines: readonly string[]): string | undefined {
  const text = lines.join('\n').trim();
  return text.length > 0 ? text : undefined;
}

/** Splits the MDX body into Challenge, Solution and Architecture. */
export function parseProjectBody(body: string): ProjectBody {
  const collected = {
    challenge: [] as string[],
    solution: [] as string[],
    architecture: [] as string[],
  };
  let current: keyof typeof collected | undefined;

  for (const line of body.replaceAll('\r\n', '\n').split('\n')) {
    if (line === '## Challenge') {
      current = 'challenge';
      continue;
    }
    if (line === '## Solution') {
      current = 'solution';
      continue;
    }
    if (line === '## Architecture') {
      current = 'architecture';
      continue;
    }
    if (current) collected[current].push(line);
  }

  const result: {
    challenge?: string;
    solution?: string;
    architecture?: string;
  } = {};

  for (const name of Object.values(HEADINGS)) {
    const text = sectionText(collected[name]);
    if (text) result[name] = text;
  }

  return result;
}
