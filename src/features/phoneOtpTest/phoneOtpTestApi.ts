import { apiClient } from '@/shared/services/apiClient';
import type { PhoneOtpTestResponse } from './phoneOtpTestRules';

// DEV-ONLY phone OTP test (MSG91 widget). Backend: routes/phoneOtpTest.routes.js
// on Railway dev; 404 unless PHONE_OTP_TEST_ENABLED=true there.
const START_PATH = '/v1/phone-otp-test/start';
const VERIFY_PATH = '/v1/phone-otp-test/verify';
// Verify waits on two MSG91 calls (up to 10 s each on the server).
const TIMEOUT_MS = 30000;

export type PhoneOtpTestResult = { status: number; body: PhoneOtpTestResponse | null };

/**
 * Every HTTP status comes back as a result (never thrown), so the screen can
 * show the server's exact message. Only a network failure throws.
 */
async function postForResult(path: string, payload: Record<string, unknown>): Promise<PhoneOtpTestResult> {
  let status = 0;
  const body = await apiClient.post<PhoneOtpTestResponse | null>(path, payload, {
    timeout: TIMEOUT_MS,
    redactBodyInLogs: true,
    validateStatus: (httpStatus: number) => {
      status = httpStatus;
      return true;
    },
  });
  return { status, body: body && typeof body === 'object' ? body : null };
}

/** Sends only the number. */
export function startPhoneOtpTest(phoneNumber: string): Promise<PhoneOtpTestResult> {
  return postForResult(START_PATH, { phoneNumber });
}

/** Sends only our request id and the typed code - never the number. */
export function verifyPhoneOtpTest(requestId: number, code: string): Promise<PhoneOtpTestResult> {
  return postForResult(VERIFY_PATH, { requestId, code });
}
