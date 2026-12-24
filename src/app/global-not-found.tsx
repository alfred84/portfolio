import type { Metadata } from 'next';
import Link from 'next/link';
import { fontVariables } from '@/shared/ui/fonts';
import './globals.css';

export const metadata: Metadata = { title: 'Page not found' };

/** For addresses without a valid language, so there is no locale to use here. */
export default function GlobalNotFound() {
  return (
    <html lang="en" className={fontVariables}>
      <body>
        <main className="mx-auto max-w-page px-4 py-section">
          <h1 className="text-display font-semibold">Page not found</h1>
          <p className="mt-4 text-fg-muted">This address does not exist.</p>
          <Link href="/" className="mt-8 inline-block text-accent underline">
            Go to the home page
          </Link>
        </main>
      </body>
    </html>
  );
}
