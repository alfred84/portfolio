/** Full years since the start year, using the year of `at`. */
export function yearsOfExperience(startYear: number, at: Date): number {
  return at.getUTCFullYear() - startYear;
}
