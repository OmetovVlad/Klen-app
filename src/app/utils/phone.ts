/**
 * Formats what the visitor typed or pasted as a Russian phone number: +7 (XXX) XXX-XX-XX.
 *
 * A leading 7 or 8 is read as the country code / trunk prefix and dropped, any other first digit
 * already belongs to the number. The old handler dropped the first digit whatever it was, so
 * "9001234567" became "+7 (001) 234-56-7" and the form refused it.
 */
export function formatRuPhone(input: string): string {
  const digits = input.replace(/\D/g, '');
  if (!digits) return '';

  const national = (/^[78]/.test(digits) ? digits.slice(1) : digits).slice(0, 10);

  let formatted = '+7';
  if (national.length > 0) formatted += ` (${national.slice(0, 3)}`;
  if (national.length > 3) formatted += `) ${national.slice(3, 6)}`;
  if (national.length > 6) formatted += `-${national.slice(6, 8)}`;
  if (national.length > 8) formatted += `-${national.slice(8, 10)}`;
  return formatted;
}
