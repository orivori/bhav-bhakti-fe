// Unit tests for phoneOtpTestRules.ts, on Node's built-in test runner.
//   node --test src/features/phoneOtpTest/phoneOtpTestRules.test.mjs
import { test } from 'node:test';
import assert from 'node:assert/strict';
import {
  describeResult,
  digitsOnly,
  isValidIndianMobile,
  isValidOtpCode,
  readRequestId,
} from './phoneOtpTestRules.ts';

test('mobile number: 10 digits starting 6-9 only', () => {
  assert.equal(isValidIndianMobile('9876543210'), true);
  assert.equal(isValidIndianMobile('6000000000'), true);
  assert.equal(isValidIndianMobile('5876543210'), false);
  assert.equal(isValidIndianMobile('987654321'), false);
  assert.equal(isValidIndianMobile('+919876543210'), false);
});

test('code: exactly 6 digits', () => {
  assert.equal(isValidOtpCode('123456'), true);
  assert.equal(isValidOtpCode('12345'), false);
  assert.equal(isValidOtpCode('12345a'), false);
});

test('digitsOnly strips spaces, plus signs and extra length', () => {
  assert.equal(digitsOnly('98765 43210', 10), '9876543210');
  assert.equal(digitsOnly('+91 98765', 10), '9198765');
  assert.equal(digitsOnly('1234567', 6), '123456');
});

test('readRequestId takes only a positive whole number', () => {
  assert.equal(readRequestId({ data: { requestId: 12 } }), 12);
  assert.equal(readRequestId({ data: { requestId: '12' } }), null);
  assert.equal(readRequestId({ data: null }), null);
  assert.equal(readRequestId(null), null);
});

test('describeResult shows the server message, code and extras', () => {
  assert.equal(
    describeResult('Send', 429, {
      success: false,
      code: 'OTP_LIMIT',
      message: 'Please wait a minute before asking for another code for this number.',
      limit: 'number_minute',
    }),
    'Send: FAILED (HTTP 429, OTP_LIMIT) - Please wait a minute before asking for another code for this number. [limit=number_minute]'
  );
  assert.equal(
    describeResult('Verify', 400, {
      success: false,
      code: 'WRONG_CODE',
      message: 'That code is not right. Please check and try again.',
      attemptsLeft: 3,
      vendorCode: 703,
    }),
    'Verify: FAILED (HTTP 400, WRONG_CODE) - That code is not right. Please check and try again. [tries left=3, MSG91 code=703]'
  );
  assert.equal(
    describeResult('Verify', 200, { success: true, code: 'VERIFIED', message: 'Number verified', data: { verified: true } }),
    'Verify: OK (HTTP 200, VERIFIED) - Number verified'
  );
  assert.equal(describeResult('Send', 404, { success: false, message: 'Not found' }), 'Send: FAILED (HTTP 404) - Not found');
  assert.equal(describeResult('Send', 502, null), 'Send: HTTP 502, no readable answer from the server');
});
