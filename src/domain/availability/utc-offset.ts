/** Current UTC offset of an IANA time zone, such as `UTC-05:00`. */
export function utcOffset(timeZone: string, at: Date): string {
  const formatted = new Intl.DateTimeFormat('en-US', {
    timeZone,
    timeZoneName: 'longOffset',
  }).format(at);
  const offset = formatted.slice(formatted.lastIndexOf('GMT'));

  return offset.replace(/^GMT/, 'UTC');
}
