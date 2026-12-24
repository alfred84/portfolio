import { Fragment } from 'react';
import { getLocale, getTranslations } from 'next-intl/server';
import {
  approach,
  experience,
  pinnedRepositories,
  profile,
  projects,
  skills,
} from '@/composition/content';
import { siteConfig } from '@/composition/site';
import { About } from '@/features/about/about';
import { Approach } from '@/features/approach/approach';
import { ContactLinks } from '@/features/contact/contact-links';
import { PinnedRepositories } from '@/features/github/pinned-repositories';
import { Hero } from '@/features/hero/hero';
import { ProjectList } from '@/features/projects/project-list';
import { SECTION_IDS } from '@/features/shell/section-ids';
import { Experience } from '@/features/experience/experience';
import { Skills } from '@/features/skills/skills';
import { Section } from '@/shared/ui/section';
export default async function HomePage() {
  const locale = await getLocale();
  const sectionTitle = await getTranslations('shell.sections');
  const githubTitle = await getTranslations('github');
  const projectText = await getTranslations('projects');
  const facts = await profile(locale);
  const skillGroups = await skills(locale);
  const career = await experience(locale);
  const working = await approach(locale);
  const featured = await projects(locale, true);
  const pins = await pinnedRepositories(locale);

  return (
    <>
      <Hero
        name={siteConfig.name}
        title={facts.title}
        valueProposition={facts.valueProposition}
        status={siteConfig.availability.status}
        github={siteConfig.links.github}
        linkedin={siteConfig.links.linkedin}
      />
      {SECTION_IDS.map((id) => (
        <Fragment key={id}>
          <Section id={id} title={sectionTitle(id)}>
            {id === 'about' ? (
              <About
                paragraphs={facts.about}
                startYear={facts.startYear}
                certifications={facts.certifications}
                now={new Date()}
              />
            ) : id === 'projects' ? (
              <ProjectList
                projects={featured}
                empty={projectText('empty')}
                allLabel={projectText('all')}
                showAllLink
              />
            ) : id === 'skills' ? (
              <Skills skills={skillGroups} />
            ) : id === 'experience' ? (
              <Experience roles={career.roles} />
            ) : id === 'approach' ? (
              <Approach approach={working} repository={siteConfig.links.repository} />
            ) : (
              <ContactLinks
                availability={siteConfig.availability}
                links={siteConfig.links}
                now={new Date()}
              />
            )}
          </Section>
          {id === 'approach' ? (
            <Section id="github" title={githubTitle('title')}>
              <PinnedRepositories repositories={pins} />
            </Section>
          ) : null}
        </Fragment>
      ))}
    </>
  );
}
