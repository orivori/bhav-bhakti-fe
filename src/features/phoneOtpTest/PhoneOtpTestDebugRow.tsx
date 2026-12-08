import React, { useState } from 'react';
import { View, TextInput, TouchableOpacity, StyleSheet, ActivityIndicator } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import { Text } from '@/components/atoms';
import { startPhoneOtpTest, verifyPhoneOtpTest, type PhoneOtpTestResult } from './phoneOtpTestApi';
import {
  PHONE_OTP_CODE_LENGTH,
  describeResult,
  digitsOnly,
  isValidIndianMobile,
  isValidOtpCode,
  readRequestId,
} from './phoneOtpTestRules';

/**
 * DEV-ONLY (Profile > Debug, .dev app only): phone OTP through MSG91's widget
 * via the dev backend. Separate from the real login screens, which stay
 * unreachable; changes no login, session or account. The typed code lives only
 * in this component's state and is never logged or shown back.
 */
export function PhoneOtpTestDebugRow() {
  const [phoneNumber, setPhoneNumber] = useState('');
  const [code, setCode] = useState('');
  const [requestId, setRequestId] = useState<number | null>(null);
  const [busy, setBusy] = useState<'send' | 'verify' | null>(null);
  const [lines, setLines] = useState<string[]>([]);

  const addLine = (line: string) => {
    const time = new Date().toLocaleTimeString();
    setLines((previous) => [`${time}  ${line}`, ...previous].slice(0, 8));
  };

  const run = async (step: 'Send' | 'Verify', call: () => Promise<PhoneOtpTestResult>) => {
    try {
      const { status, body } = await call();
      addLine(describeResult(step, status, body));
      return body;
    } catch (error) {
      const message = (error as { message?: string })?.message || 'Network error';
      addLine(`${step}: no answer (${message})`);
      return null;
    }
  };

  const handleSend = async () => {
    if (!isValidIndianMobile(phoneNumber)) {
      addLine('Send: enter a 10-digit number starting with 6, 7, 8 or 9 (no +91)');
      return;
    }
    setBusy('send');
    const sentAt = Date.now();
    const body = await run('Send', () => startPhoneOtpTest(phoneNumber));
    const newRequestId = readRequestId(body);
    if (body?.success && newRequestId) {
      setRequestId(newRequestId);
      setCode('');
      addLine(`Send: request ${newRequestId} (server answered in ${((Date.now() - sentAt) / 1000).toFixed(1)} s)`);
    }
    setBusy(null);
  };

  const handleVerify = async () => {
    if (!requestId) {
      addLine('Verify: tap Send first');
      return;
    }
    if (!isValidOtpCode(code)) {
      addLine(`Verify: enter the ${PHONE_OTP_CODE_LENGTH}-digit code`);
      return;
    }
    setBusy('verify');
    const body = await run('Verify', () => verifyPhoneOtpTest(requestId, code));
    if (body?.success) {
      setCode('');
    }
    setBusy(null);
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <View style={styles.icon}>
          <Ionicons name="chatbubble-ellipses-outline" size={20} color="#3b82f6" />
        </View>
        <View style={styles.headerText}>
          <Text variant="body" weight="medium">
            Phone OTP test (MSG91, dev)
          </Text>
          <Text variant="caption" color="secondary">
            Sends a real SMS. Only says "verified"; changes no account.
          </Text>
        </View>
      </View>

      <View style={styles.row}>
        <Text variant="body" style={styles.prefix}>
          +91
        </Text>
        <TextInput
          style={styles.input}
          value={phoneNumber}
          onChangeText={(text) => setPhoneNumber(digitsOnly(text, 10))}
          placeholder="10-digit mobile"
          placeholderTextColor="#9ca3af"
          keyboardType="number-pad"
          maxLength={10}
          editable={busy === null}
        />
        <TouchableOpacity
          style={[styles.button, busy !== null && styles.buttonDisabled]}
          onPress={handleSend}
          disabled={busy !== null}
          activeOpacity={0.7}
        >
          {busy === 'send' ? <ActivityIndicator size="small" color="#ffffff" /> : <Text style={styles.buttonText}>Send</Text>}
        </TouchableOpacity>
      </View>

      <View style={styles.row}>
        <TextInput
          style={styles.input}
          value={code}
          onChangeText={(text) => setCode(digitsOnly(text, PHONE_OTP_CODE_LENGTH))}
          placeholder={`${PHONE_OTP_CODE_LENGTH}-digit code`}
          placeholderTextColor="#9ca3af"
          keyboardType="number-pad"
          maxLength={PHONE_OTP_CODE_LENGTH}
          autoComplete="sms-otp"
          textContentType="oneTimeCode"
          editable={busy === null}
        />
        <TouchableOpacity
          style={[styles.button, (busy !== null || !requestId) && styles.buttonDisabled]}
          onPress={handleVerify}
          disabled={busy !== null}
          activeOpacity={0.7}
        >
          {busy === 'verify' ? <ActivityIndicator size="small" color="#ffffff" /> : <Text style={styles.buttonText}>Verify</Text>}
        </TouchableOpacity>
      </View>

      <Text variant="caption" color="secondary">
        {requestId ? `Current request: ${requestId}` : 'No request yet'}
      </Text>
      {lines.map((line, index) => (
        <Text key={`${index}-${line}`} variant="caption" style={styles.resultLine} selectable>
          {line}
        </Text>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingVertical: 12,
    paddingHorizontal: 16,
    gap: 8,
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  icon: {
    width: 36,
    alignItems: 'flex-start',
  },
  headerText: {
    flex: 1,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  prefix: {
    minWidth: 32,
  },
  input: {
    flex: 1,
    minHeight: 44,
    borderWidth: 1,
    borderColor: '#d1d5db',
    borderRadius: 8,
    paddingHorizontal: 12,
    fontSize: 16,
    color: '#111827',
    backgroundColor: '#ffffff',
  },
  button: {
    minWidth: 80,
    minHeight: 44,
    borderRadius: 8,
    backgroundColor: '#3b82f6',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 12,
  },
  buttonDisabled: {
    opacity: 0.5,
  },
  buttonText: {
    color: '#ffffff',
    fontWeight: '600',
  },
  resultLine: {
    color: '#111827',
    lineHeight: 18,
  },
});
