/** Christmas 2026 experience. Automatically disappears at midnight (Africa/Lagos) as 2 January 2027 begins. */
export const FESTIVE_START = Date.parse('2026-12-01T00:00:00+01:00');
export const FESTIVE_END = Date.parse('2027-01-02T00:00:00+01:00');
const BOXING_DAY = Date.parse('2026-12-26T00:00:00+01:00');
const NEW_YEAR = Date.parse('2027-01-01T00:00:00+01:00');

/** The greeting for a moment in time, or null once 2 January begins. */
export function festiveGreeting(now: number): string | null {
  if (now < FESTIVE_START || now >= FESTIVE_END) return null;
  if (now >= NEW_YEAR) return 'Happy New Year';
  if (now >= BOXING_DAY) return 'Season’s Greetings';
  return 'Merry Christmas';
}

export const CRACKER_FORTUNES: readonly string[] = [
  'Christmas miracle: Turnitin returned 4%, and it was only your cover page.',
  'Santa checked your references twice: every APA 7th comma is in order. Straight to the Nice List.',
  'Your supervisor read Chapter 4 and wrote only two words: "Well done." Frame it.',
  'May your battery stay at 98% and NEPA keep the street glowing through 2 January.',
  'Festive finding (p < .001): extra Christmas jollof improves literature review stamina.',
  'May every scholarship portal submit cleanly on your first click before the deadline rush.',
  'Unwrapped gift: zero surprise model breaks, a calm viva panel, and cold malt afterwards.',
  'Dear Santa, all I want this December is a clean regression table and quiet neighbours.',
];

export function rankForGifts(count: number): string {
  if (count >= 8) return 'Chief Research Santa';
  if (count >= 5) return 'Supervisor’s Favourite';
  if (count >= 2) return 'Nice List Scholar';
  if (count >= 1) return 'Festive Elf';
  return 'Catch a gift or tap a bauble';
}
