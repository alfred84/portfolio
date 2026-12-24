'use client';

import type { ReactNode } from 'react';

interface ErrorPageProps {
  readonly error: unknown;
  readonly retry: () => void;
}

export function ErrorPage(_props: ErrorPageProps): ReactNode {
  return null;
}
