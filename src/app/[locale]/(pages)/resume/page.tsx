import { getLocale } from 'next-intl/server';
import { experience, profile, resumeDownload, skills } from '@/composition/content';
import { siteConfig } from '@/composition/site';
import { Resume } from '@/features/resume/resume';

export default async function ResumePage() {
  const locale = await getLocale();
  const facts = await profile(locale);
  const skillGroups = await skills(locale);
  const career = await experience(locale);

  return (
    <Resume
      name={siteConfig.name}
      title={facts.title}
      summary={facts.about}
      roles={career.roles}
      skills={skillGroups}
      certifications={facts.certifications}
      download={resumeDownload(locale)}
    />
  );
}
