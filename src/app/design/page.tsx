import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { DesignPreview } from '@/features/design-preview/design-preview';
import { isDesignPreviewEnabled } from '@/features/design-preview/is-design-preview-enabled';
import { serverEnv } from '@/shared/config/env.server';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = { title: 'Design preview' };

export default function DesignPage() {
  if (!isDesignPreviewEnabled(serverEnv.deployEnv)) notFound();
  return <DesignPreview />;
}
