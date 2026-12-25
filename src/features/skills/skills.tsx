import { useTranslations } from 'next-intl';
import type { LinkedSkills } from '@/application/skill/link-skill-projects';
import { isPlaceholder } from '@/domain/content/placeholder';
import { SKILL_CATEGORIES, type Skills as SkillGroups } from '@/domain/skill/skill';
import { Badge } from '@/shared/ui/badge';
import { Heading } from '@/shared/ui/heading';
import { Link } from '@/shared/ui/link';

interface SkillsProps {
  readonly skills: SkillGroups | LinkedSkills;
}

export function Skills({ skills }: SkillsProps) {
  const t = useTranslations('skills');

  return (
    <div className="space-y-8">
      {SKILL_CATEGORIES.flatMap((category) => {
        const items = skills[category] ?? [];
        if (items.length === 0) return [];

        return [
          <section key={category}>
            <Heading level={3}>{t(category)}</Heading>
            <ul className="mt-4 space-y-3">
              {items.map((skill) => (
                <li key={skill.name}>
                  {isPlaceholder(skill.name) ? <Badge>{skill.name}</Badge> : <p>{skill.name}</p>}
                  {skill.context ? (
                    <p className="text-fg-muted">
                      {isPlaceholder(skill.context) ? (
                        <Badge>{skill.context}</Badge>
                      ) : (
                        skill.context
                      )}
                    </p>
                  ) : null}
                  {skill.projects && skill.projects.length > 0 ? (
                    <ul className="mt-2 flex flex-wrap gap-3">
                      {skill.projects.slice(0, 3).flatMap((project) =>
                        typeof project === 'string'
                          ? []
                          : [
                              <li key={project.slug}>
                                <Link href={`/projects/${project.slug}`}>{project.title}</Link>
                              </li>,
                            ],
                      )}
                    </ul>
                  ) : null}
                </li>
              ))}
            </ul>
          </section>,
        ];
      })}
    </div>
  );
}
