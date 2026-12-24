import { describe, expect, it } from 'vitest';
import { parseProjectBody } from './parse-project-body';

describe('parseProjectBody', () => {
  it('FP-05: reads Challenge, Solution and Architecture from the body', () => {
    expect(
      parseProjectBody(
        [
          '## Challenge',
          '',
          'The notes disappeared offline.',
          '',
          '## Solution',
          '',
          'The client writes locally.',
          '',
          '## Architecture',
          '',
          'A queue syncs later.',
        ].join('\n'),
      ),
    ).toEqual({
      challenge: 'The notes disappeared offline.',
      solution: 'The client writes locally.',
      architecture: 'A queue syncs later.',
    });
  });

  it('FP-07: omits a section that has no text', () => {
    expect(parseProjectBody('## Challenge\n\n## Solution\n\nKept locally.\n')).toEqual({
      solution: 'Kept locally.',
    });
  });

  it('FP-05: ignores text that sits before the first section heading', () => {
    expect(
      parseProjectBody(
        'Intro that is not a section.\n\n## Challenge\n\nThe notes disappeared offline.\n',
      ),
    ).toEqual({
      challenge: 'The notes disappeared offline.',
    });
  });

  it('FP-07: keeps a TODO(me) section as content', () => {
    expect(parseProjectBody('## Challenge\n\nTODO(me): the problem this project solved\n')).toEqual(
      {
        challenge: 'TODO(me): the problem this project solved',
      },
    );
  });
});
