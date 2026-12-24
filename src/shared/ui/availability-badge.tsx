import { useTranslations } from 'next-intl';
import type { Availability } from '@/domain/availability/availability';
import { Badge } from './badge';

interface AvailabilityBadgeProps {
  readonly status: Availability['status'];
}

export function AvailabilityBadge({ status }: AvailabilityBadgeProps) {
  const t = useTranslations('availability.status');
  const tone = status === 'unavailable' ? 'neutral' : 'accent';

  return <Badge tone={tone}>{t(status)}</Badge>;
}
