/**
 * Reads a price typed in the dashboard ("80,000", "₦80,000" or "80000") as a number.
 * Returns null for notes such as "/ 1000 wds", so a note is never saved as a price.
 */
export function parsePriceInput(text: string | null | undefined): number | null {
  const digits = (text ?? '').replace(/[₦,\s]/g, '');
  return /^\d+$/.test(digits) && Number(digits) > 0 ? Number(digits) : null;
}
