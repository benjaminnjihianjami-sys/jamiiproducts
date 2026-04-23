/**
 * Normalize a Kenyan phone number to 2547XXXXXXXX / 2541XXXXXXXX format
 * accepted by M-Pesa Daraja.
 * Accepts: +2547..., 2547..., 07..., 7..., with spaces/dashes.
 * Returns null if the input can't be normalized to a KE mobile number.
 */
export function normalizeKEPhone(raw: string): string | null {
  const digits = raw.replace(/\D/g, "");
  let core: string;
  if (digits.startsWith("254") && (digits[3] === "7" || digits[3] === "1") && digits.length === 12) {
    core = digits;
  } else if (digits.startsWith("0") && (digits[1] === "7" || digits[1] === "1") && digits.length === 10) {
    core = "254" + digits.slice(1);
  } else if ((digits.startsWith("7") || digits.startsWith("1")) && digits.length === 9) {
    core = "254" + digits;
  } else {
    return null;
  }
  return core;
}
