/** Christmas 2026 look. It removes itself at midnight, Nigerian time, as 3 January 2027 begins. */
export const FESTIVE_END = Date.parse('2027-01-03T00:00:00+01:00');
const BOXING_DAY = Date.parse('2026-12-26T00:00:00+01:00');
const NEW_YEAR = Date.parse('2027-01-01T00:00:00+01:00');

/** The greeting for a moment in time, or null once the season is over. */
export function festiveGreeting(now: number): string | null {
  if (now >= FESTIVE_END) return null;
  if (now >= NEW_YEAR) return 'Happy New Year';
  if (now >= BOXING_DAY) return 'Season’s Greetings';
  return 'Merry Christmas';
}
