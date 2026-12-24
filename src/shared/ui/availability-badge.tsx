import type { Availability } from '@/domain/availability/availability';

interface AvailabilityBadgeProps {
  readonly status: Availability['status'];
}

export function AvailabilityBadge(_props: AvailabilityBadgeProps) {
  return null;
}
