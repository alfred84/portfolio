import { useTranslations } from 'next-intl';

export default function HomePage() {
  const t = useTranslations('home');

  return (
    <main className="mx-auto max-w-page px-6 py-section">
      <h1 className="text-display font-semibold">{t('title')}</h1>
      <p className="mt-4 text-fg-muted">{t('status')}</p>
    </main>
  );
}
