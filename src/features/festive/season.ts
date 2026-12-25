/** Christmas and New Year 2026/27. Everything runs on Lagos time and turns itself off after 7 January 2027. */
const lagos = (day: string) => Date.parse(`${day}T00:00:00+01:00`);

export const FESTIVE_START = lagos('2026-12-01');
export const FESTIVE_END = lagos('2027-01-08');
const CHRISTMAS = lagos('2026-12-25');
const BOXING_DAY = lagos('2026-12-26');
const AFTER_BOXING_DAY = lagos('2026-12-27');
const MESSAGES_PAUSE = lagos('2026-12-29');
const NEW_YEAR = lagos('2027-01-01');
const NEW_YEAR_MESSAGE_END = lagos('2027-01-04');

/** The greeting for a moment in time, or null once 8 January begins. */
export function festiveGreeting(now: number): string | null {
  if (now < FESTIVE_START || now >= FESTIVE_END) return null;
  if (now >= NEW_YEAR) return 'Happy New Year';
  if (now >= AFTER_BOXING_DAY) return 'Season’s Greetings';
  if (now >= BOXING_DAY) return 'Happy Boxing Day';
  return 'Merry Christmas';
}

export function isNewYear(now: number): boolean {
  return now >= NEW_YEAR;
}

export type FestiveMessageId = 'christmas' | 'boxing-day' | 'after-boxing-day' | 'new-year';

/** Which greeting card is due: 25 December, 26 December, 27 to 28 December, and 1 to 3 January. */
export function festiveMessageId(now: number): FestiveMessageId | null {
  if (now < CHRISTMAS || now >= NEW_YEAR_MESSAGE_END) return null;
  if (now >= NEW_YEAR) return 'new-year';
  if (now >= MESSAGES_PAUSE) return null;
  if (now >= AFTER_BOXING_DAY) return 'after-boxing-day';
  if (now >= BOXING_DAY) return 'boxing-day';
  return 'christmas';
}

export const FESTIVE_MESSAGES: Record<
  FestiveMessageId,
  { design: 'tree' | 'parcel' | 'fireworks'; eyebrow: string; title: string; body: string; button: string }
> = {
  christmas: {
    design: 'tree',
    eyebrow: '25 December 2026',
    title: 'Merry Christmas',
    body: 'Thank you for trusting us with your projects, your applications and your big plans this year. Today, put the laptop down. Eat well, call the people you love and rest. The work will still be there when you are ready.',
    button: 'Merry Christmas to you too',
  },
  'boxing-day': {
    design: 'parcel',
    eyebrow: '26 December 2026',
    title: 'Happy Boxing Day',
    body: 'We hope yesterday was full of good food and good people. Here is a small gift from us: permission to leave Chapter Three closed for one more day. Warm up the jollof, stay with your people and enjoy it.',
    button: 'I accept this gift',
  },
  'after-boxing-day': {
    design: 'parcel',
    eyebrow: 'Christmas and Boxing Day',
    title: 'Still celebrating with you',
    body: 'If you were away from your phone, we kept this for you. Merry Christmas and a happy Boxing Day. Thank you for being part of our year. We hope you are rested, well fed and surrounded by people you love.',
    button: 'Thank you',
  },
  'new-year': {
    design: 'fireworks',
    eyebrow: 'Welcome to 2027',
    title: 'Happy New Year',
    body: 'Whatever last year left unfinished, the thesis, the application or the job search, you have a clean page now. Pick one thing and start small. We are glad to be on the way with you.',
    button: 'Start the year',
  },
};

export const CRACKER_FORTUNES: readonly string[] = [
  'Christmas miracle: Turnitin returned 4%, and it was only your cover page.',
  'Santa checked your references twice: every APA 7th comma is in order. Straight to the Nice List.',
  'Your supervisor read Chapter 4 and wrote only two words: "Well done." Frame it.',
  'May your battery stay at 98% and NEPA keep the street glowing into the new year.',
  'Festive finding (p < .001): extra Christmas jollof improves literature review stamina.',
  'May every scholarship portal submit cleanly on your first click before the deadline rush.',
  'Unwrapped gift: zero surprise model breaks, a calm viva panel, and cold malt afterwards.',
  'Dear Santa, all I want this December is a clean regression table and quiet neighbours.',
];

/** Used from 1 January. Same length as CRACKER_FORTUNES, so a page left open past midnight keeps working. */
export const NEW_YEAR_FORTUNES: readonly string[] = [
  'New year forecast: your supervisor replies to the first email. Yes, the first one.',
  'Your 2027 references will arrive already in APA 7th order. Even the websites.',
  'Your supervisor read Chapter 4 and wrote only two words: "Well done." Frame it.',
  'May your battery stay at 98% and NEPA behave all through January.',
  'New Year finding (p < .001): leftover jollof improves literature review stamina.',
  'May every scholarship portal submit cleanly on your first click before the deadline rush.',
  'Coming up: zero surprise model breaks, a calm viva panel, and cold malt afterwards.',
  'Resolution accepted: the file will never again be called final_final_v7.docx.',
];

export function rankForGifts(count: number, newYear = false): string {
  if (count >= 8) return newYear ? 'Chief Researcher 2027' : 'Chief Research Santa';
  if (count >= 5) return 'Supervisor’s Favourite';
  if (count >= 2) return 'Nice List Scholar';
  if (count >= 1) return 'Festive Elf';
  return 'Catch a gift or tap a bauble';
}
