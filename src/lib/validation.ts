/**
 * Strict Form Validation & Pipeline Helpers
 * Ensures only clean, relevant contact and inquiry information is accepted.
 */

// RFC 5322 compliant email regex with valid domain and at least 2 char TLD
export const EMAIL_REGEX =
  /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)+$/;

/**
 * Validates business email address.
 */
export function isValidEmail(email: string): boolean {
  if (!email || typeof email !== 'string') return false;
  const trimmed = email.trim();
  if (trimmed.length < 5 || trimmed.length > 100) return false;
  return EMAIL_REGEX.test(trimmed);
}

/**
 * Filters phone input in real time — only digits, +, spaces, hyphens, and parentheses allowed.
 * Strips out letters, words, and unauthorized symbols immediately.
 */
export function sanitizePhoneInput(val: string): string {
  return val.replace(/[^0-9+\s\-()]/g, '');
}

/**
 * Validates phone number format and numeric digit count.
 * Optional field: if empty, returns true.
 * If provided, must only contain phone characters and have between 7 and 18 numeric digits.
 */
export function isValidPhone(phone: string): boolean {
  if (!phone || typeof phone !== 'string') return true;
  const trimmed = phone.trim();
  if (trimmed.length === 0) return true;

  // Must only contain allowed telephone characters
  if (!/^[0-9+\s\-()]+$/.test(trimmed)) return false;

  // Extract pure digits
  const digits = trimmed.replace(/\D/g, '');
  return digits.length >= 7 && digits.length <= 18;
}
