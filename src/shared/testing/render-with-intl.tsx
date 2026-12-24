import { render } from '@testing-library/react';
import { NextIntlClientProvider } from 'next-intl';
import type { ReactNode } from 'react';
import type { Locale } from '@/domain/locale/locale';
import en from '../../../messages/en.json';
import es from '../../../messages/es.json';

const MESSAGES = { en, es };

/** Renders a component with the real messages of a locale. For tests only. */
export function renderWithIntl(ui: ReactNode, locale: Locale = 'en') {
  return render(
    <NextIntlClientProvider locale={locale} messages={MESSAGES[locale]} timeZone="UTC">
      {ui}
    </NextIntlClientProvider>,
  );
}
