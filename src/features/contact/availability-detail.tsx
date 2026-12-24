import { useTranslations } from 'next-intl';
import type { Availability } from '@/domain/availability/availability';
import { utcOffset } from '@/domain/availability/utc-offset';
import { isPlaceholder } from '@/domain/content/placeholder';
import { Badge } from '@/shared/ui/badge';
import { AvailabilityBadge } from '@/shared/ui/availability-badge';

interface AvailabilityDetailProps {
  readonly availability: Availability;
  readonly now: Date;
}

export function AvailabilityDetail({ availability, now }: AvailabilityDetailProps) {
  const t = useTranslations('availability');
  const showTypes = availability.status !== 'unavailable';

  return (
    <div className="space-y-3">
      <AvailabilityBadge status={availability.status} />
      <p>{availability.remote ? t('remote') : t('notRemote')}</p>
      {isPlaceholder(availability.timeZone) ? (
        <Badge>{availability.timeZone}</Badge>
      ) : (
        <p>{`${availability.timeZone} (${utcOffset(availability.timeZone, now)})`}</p>
      )}
      {showTypes ? (
        <ul aria-label={t('engagementTypes')} className="flex flex-wrap gap-2">
          {availability.engagementTypes.map((type) => (
            <li key={type}>
              <Badge>{t(`engagement.${type}`)}</Badge>
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}
