/**
 * Generates unique Animal Digital Passport identifiers in Farm2Buyer standard format (e.g., F2B-10952 or UL-10952).
 */
export function generatePassportId(prefix: 'F2B' | 'UL' = 'F2B'): string {
  const randomNum = Math.floor(10000 + Math.random() * 90000);
  return `${prefix}-${randomNum}`;
}
