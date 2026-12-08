// DEV-ONLY phone OTP test (MSG91 widget, 2026-12-08). Pure rules for the
// Profile > Debug row, kept free of React Native so Node can test them:
//   node --test src/features/phoneOtpTest/phoneOtpTestRules.test.mjs

export const PHONE_OTP_CODE_LENGTH = 6;

// What the backend answers on every status (routes/phoneOtpTest.routes.js):
// { success, code, message, data?, limit?, attemptsLeft?, vendorCode?, reason? }
export type PhoneOtpTestResponse = {
  success?: boolean;
  code?: string;
  message?: string;
  data?: { requestId?: number; expiresAt?: string; verified?: boolean } | null;
  limit?: string;
  attemptsLeft?: number;
  vendorCode?: number | null;
  reason?: string;
};

/** 10 digits, first digit 6-9: the same rule the backend applies. */
export function isValidIndianMobile(value: string): boolean {
  return /^[6-9]\d{9}$/.test(value);
}

export function isValidOtpCode(value: string): boolean {
  return new RegExp(`^\\d{${PHONE_OTP_CODE_LENGTH}}$`).test(value);
}

/** Keeps digits only and caps the length, for the two text fields. */
export function digitsOnly(value: string, maxLength: number): string {
  return value.replace(/\D/g, '').slice(0, maxLength);
}

export function readRequestId(body: PhoneOtpTestResponse | null | undefined): number | null {
  const id = body?.data?.requestId;
  return typeof id === 'number' && Number.isSafeInteger(id) && id > 0 ? id : null;
}

/**
 * One line for the screen: the server's own message and code, plus any extra
 * detail it sent. Never includes the code the user typed.
 */
export function describeResult(step: 'Send' | 'Verify', status: number, body: PhoneOtpTestResponse | null): string {
  if (!body || typeof body !== 'object') {
    return `${step}: HTTP ${status}, no readable answer from the server`;
  }
  const extras = [
    body.limit ? `limit=${body.limit}` : null,
    typeof body.attemptsLeft === 'number' ? `tries left=${body.attemptsLeft}` : null,
    body.reason ? `reason=${body.reason}` : null,
    typeof body.vendorCode === 'number' ? `MSG91 code=${body.vendorCode}` : null,
  ].filter(Boolean);
  const head = `${step}: ${body.success ? 'OK' : 'FAILED'} (HTTP ${status}${body.code ? `, ${body.code}` : ''})`;
  const message = body.message ? ` - ${body.message}` : '';
  return `${head}${message}${extras.length ? ` [${extras.join(', ')}]` : ''}`;
}
