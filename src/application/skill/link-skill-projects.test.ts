import { describe, expect, it } from 'vitest';
import { linkSkillProjects } from './link-skill-projects';

const skills = {
  frontend: [
    {
      name: 'TypeScript',
      projects: ['offline-notes', 'draft-notes', 'missing-notes'],
    },
  ],
};

const visible = [
  { slug: 'offline-notes', title: 'Offline notes' },
  { slug: 'draft-notes', title: 'Draft notes' },
];

describe('linkSkillProjects', () => {
  it('SK-04: resolves a skill slug to the project title', () => {
    const linked = linkSkillProjects(skills, visible);

    expect(linked.frontend?.[0]?.projects).toEqual([
      { slug: 'offline-notes', title: 'Offline notes' },
      { slug: 'draft-notes', title: 'Draft notes' },
    ]);
  });

  it('PB-08: leaves out a project that is not in the visible list', () => {
    const linked = linkSkillProjects(skills, [{ slug: 'offline-notes', title: 'Offline notes' }]);

    expect(linked.frontend?.[0]?.projects).toEqual([
      { slug: 'offline-notes', title: 'Offline notes' },
    ]);
  });

  it('SK-04: leaves a skill without project references unlinked', () => {
    const linked = linkSkillProjects(
      { frontend: [{ name: 'TypeScript' }], needsReview: false },
      visible,
    );

    expect(linked.frontend?.[0]?.projects).toEqual([]);
  });

  it('SK-04: keeps at most three project links', () => {
    const linked = linkSkillProjects(
      {
        frontend: [
          {
            name: 'TypeScript',
            projects: ['one', 'two', 'three', 'four'],
          },
        ],
      },
      [
        { slug: 'one', title: 'One' },
        { slug: 'two', title: 'Two' },
        { slug: 'three', title: 'Three' },
        { slug: 'four', title: 'Four' },
      ],
    );

    expect(linked.frontend?.[0]?.projects?.map((project) => project.slug)).toEqual([
      'one',
      'two',
      'three',
    ]);
  });
});
