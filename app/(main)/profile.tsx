import React, { useCallback, useState } from 'react';
import { View, ScrollView, TouchableOpacity, Alert, StyleSheet, Modal, Platform, Linking, Switch, PermissionsAndroid } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { SafeAreaView } from 'react-native-safe-area-context';
import { router } from 'expo-router';
import { useFocusEffect } from '@react-navigation/native';
import * as IntentLauncher from 'expo-intent-launcher';
import Constants from 'expo-constants';
import * as Updates from 'expo-updates';
import { getCrashlytics, crash as triggerCrash } from '@react-native-firebase/crashlytics';

import { Button, Text } from '@/components/atoms';
import { useAuth, IS_TEST_ACCOUNT } from '@/features/authentication/hooks/useAuth';
import { usePremiumStore } from '@/store/premiumStore';
import { useNotificationPermissionStore } from '@/store/notificationPermissionStore';
import { useTranslation } from 'react-i18next';
import { useI18nStore, SELECTABLE_LANGUAGES } from '@/shared/stores/i18nStore';
import { useTabBarHeight } from '@/hooks/useTabBarHeight';
import { profileService } from '@/features/profile/services/profileService';
import { getSupportId } from '@/shared/utils/supportId';
import { logPaywallHit, logUpgradeCtaClicked } from '@/utils/analytics/conversionEvents';
import { getInstalledBuild } from '@/utils/appUpdate/installedBuild';
import { showTestRewardedAd } from '@/features/ads/rewardedAd';
import { useAdFlowStore } from '@/store/adFlowStore';
import { isUpdatePromptAllowedOnThisBuild } from '@/utils/appUpdate/useUpdateRequirement';
import { PhoneOtpTestDebugRow } from '@/features/phoneOtpTest/PhoneOtpTestDebugRow';

// .dev-only: the stored flag can't be read with adb on this build, and it and
// Android's own permission explain why the notification question did or didn't
// appear. Rechecked each time Profile is opened.
function NotificationDebugRow() {
  const hasAsked = useNotificationPermissionStore((state) => state.hasRequestedPermission);
  const [isAllowed, setIsAllowed] = useState<boolean | null>(null);

  useFocusEffect(
    useCallback(() => {
      PermissionsAndroid.check(PermissionsAndroid.PERMISSIONS.POST_NOTIFICATIONS)
        .then(setIsAllowed)
        .catch(() => setIsAllowed(null));
    }, [])
  );

  const allowedLabel = isAllowed === null ? 'unknown' : isAllowed ? 'allowed' : 'not allowed';

  return (
    <View style={[styles.optionItem, styles.optionItemStatic]}>
      <View style={styles.optionIcon}>
        <Ionicons name="notifications-outline" size={20} color="#3b82f6" />
      </View>
      <View style={styles.optionContent}>
        <Text variant="body" weight="medium">
          Notification question
        </Text>
        <Text variant="caption" color="secondary">
          {`Already asked: ${hasAsked ? 'yes' : 'no'} · Android: ${allowedLabel}`}
        </Text>
      </View>
    </View>
  );
}

export default function ProfileScreen() {
  const { user, debugSimulateShortSession, debugForceLiveAuthFailure } = useAuth();
  const { isPremium, setShowPaywall } = usePremiumStore();
  const { t } = useTranslation();
  const { language, setLanguage, getLanguageLabel } = useI18nStore();
  const { contentPadding } = useTabBarHeight();
  const [showLanguageModal, setShowLanguageModal] = useState(false);
  const [displayName, setDisplayName] = useState<string | null>(null);
  const [supportId, setSupportId] = useState<string | null>(getSupportId(user));
  const isGuest = user?.authProvider === 'guest';

  // Refetches on every focus (not just mount) so returning from Edit Profile
  // reflects a just-saved name without a full app restart - matches the
  // tab-persistence model already used elsewhere in this app rather than a
  // separate optimistic-update mechanism.
  useFocusEffect(
    useCallback(() => {
      let isMounted = true;
      profileService
        .getProfile()
        .then((profile) => {
          if (!isMounted) return;
          setDisplayName(profile.name || null);
          setSupportId(getSupportId(profile));
        })
        .catch((error) => {
          console.error('Failed to load profile:', error);
        });
      return () => {
        isMounted = false;
      };
    }, [])
  );

  const languages = SELECTABLE_LANGUAGES.map((code) => ({
    code,
    name: getLanguageLabel(code),
  }));

  // .dev-only: verifies the frontend's session-expiry fix (CLAUDE.md §87/91)
  // without waiting for a real 10-day JWT to expire. Logs in with a
  // fabricated token expiring in ~10s; the actual check only runs on a cold
  // start (authStore.ts's initializeAuth), so a force-quit+reopen after the
  // window passes is what actually proves it - this button alone doesn't.
  const handleDebugShortSession = () => {
    Alert.alert(
      'Simulate short session',
      "This logs you in with a token expiring in ~10 seconds - real API calls will start failing right after, that's expected. Wait 10+ seconds, then force-quit and reopen the app to confirm it correctly signs you out.",
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Simulate',
          onPress: async () => {
            await debugSimulateShortSession(10);
            Alert.alert('Done', 'Logged in with a ~10s token. Wait 10+ seconds, then force-quit and reopen the app.');
          },
        },
      ]
    );
  };

  // .dev-only: verifies the 401/login-prompt fix live, no restart needed -
  // logs in with a bad-signature token, then calls a real protected+flagged
  // endpoint (Get Profile) to trigger a genuine 401 from the backend.
  // the app should silently renew and carry on, with no prompt.
  const handleDebugForceLiveAuthFailure = () => {
    Alert.alert(
      'Simulate live 401',
      "This logs you in with a bad-signature token, then immediately calls Get Profile, which the backend will reject with a real 401. The app should silently renew, with no prompt and no restart needed.",
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Simulate', onPress: debugForceLiveAuthFailure },
      ]
    );
  };

  // .dev-only: forces a real, native JS-thread crash via
  // crashlytics().crash() to confirm Crashlytics is actually reporting -
  // this immediately kills the app, so it's a real crash, not a simulation.
  // Reopen the app afterward; the report reaches the Firebase Console within
  // a few minutes (sometimes needs a second cold start to flush).
  const handleDebugTestCrash = () => {
    Alert.alert(
      'Test crash',
      'This will force-close the app immediately to send a real test crash to Crashlytics. Reopen the app after, and check the Firebase Console in a few minutes.',
      [
        { text: 'Cancel', style: 'cancel' },
        { text: 'Crash now', style: 'destructive', onPress: () => triggerCrash(getCrashlytics()) },
      ]
    );
  };

  // .dev-only: loads and shows one Google test ad - no feed, no backend
  // call - and reports what happened (A4 test build, Revenue Model §5e).
  const [isTestAdRunning, setIsTestAdRunning] = useState(false);
  const handleDebugShowTestAd = async () => {
    if (isTestAdRunning) return;
    setIsTestAdRunning(true);
    try {
      const outcome = await showTestRewardedAd();
      const message =
        outcome === 'rewarded'
          ? 'Reward earned'
          : outcome === 'closed_no_reward'
            ? 'Closed, no reward'
            : outcome === 'failed'
              ? 'Ad could not be shown'
              : `No ad loaded (${outcome.ok ? 'unknown' : outcome.reason})`;
      Alert.alert('Test ad', message);
    } finally {
      setIsTestAdRunning(false);
    }
  };

  // .dev-only: the next ad load fails, to test the no_fill path. Turns
  // itself off once used.
  const simulateNoAd = useAdFlowStore((state) => state.simulateNoAd);
  const setSimulateNoAd = useAdFlowStore((state) => state.setSimulateNoAd);

  const handleEditProfile = () => {
    router.push('/(main)/edit-profile');
  };

  const handleManageSubscription = () => {
    if (!isPremium) {
      logPaywallHit({ trigger_feature: 'manage_subscription' });
      setShowPaywall(true);
      return;
    }
    // Premium-management UI (cancel/change plan, billing history, etc.)
    // doesn't exist yet - stubbed until it's built.
    Alert.alert(
      t('profile.manageSubscription'),
      language === 'hi' ? 'यह सुविधा जल्द आ रही है' : 'This feature is coming soon!'
    );
  };

  const handleOpenNotificationSettings = () => {
    if (Platform.OS === 'android') {
      // Same technique as the Sound Settings fix (RingtoneFeedCard.tsx) -
      // APP_NOTIFICATION_SETTINGS needs the package-name extra to scope it
      // to this app specifically, otherwise it can land on a generic
      // all-apps notification list. Package read dynamically from
      // app.json/expoConfig, not hardcoded, so it can't drift out of sync.
      const packageName = Constants.expoConfig?.android?.package;
      IntentLauncher.startActivityAsync(
        IntentLauncher.ActivityAction.APP_NOTIFICATION_SETTINGS,
        packageName ? { extra: { 'android.provider.extra.APP_PACKAGE': packageName } } : undefined
      ).catch(() => Linking.openSettings());
    } else {
      Linking.openSettings();
    }
  };

  const accountOptions = [
    {
      id: 1,
      title: t('profile.editProfile'),
      icon: 'person-outline',
      description: language === 'hi' ? 'अपना नाम और जानकारी अपडेट करें' : 'Update your name and information',
      onPress: handleEditProfile,
    },
    {
      id: 2,
      title: t('profile.manageSubscription'),
      icon: 'card-outline',
      description: isPremium
        ? (language === 'hi' ? 'प्रीमियम सदस्यता प्रबंधित करें' : 'Manage your premium subscription')
        : (language === 'hi' ? 'प्रीमियम में अपग्रेड करें' : 'Upgrade to premium'),
      onPress: handleManageSubscription,
    },
    {
      id: 3,
      title: language === 'hi' ? 'खाता हटाएं' : 'Delete Account',
      icon: 'trash-outline',
      description: language === 'hi' ? 'अपना खाता स्थायी रूप से हटाएं' : 'Permanently delete your account',
      onPress: () => router.push('/(main)/delete-account'),
    },
  ];

  const appOptions = [
    {
      id: 1,
      title: t('profile.language'),
      icon: 'language-outline',
      description: getLanguageLabel(language),
      onPress: () => setShowLanguageModal(true),
    },
    {
      id: 2,
      title: t('profile.notifications'),
      icon: 'notifications-outline',
      description: language === 'hi' ? 'सूचना प्राथमिकताएं प्रबंधित करें' : 'Manage notification preferences',
      onPress: handleOpenNotificationSettings,
    },
    {
      id: 3,
      title: t('profile.privacy'),
      icon: 'shield-checkmark-outline',
      description: language === 'hi' ? 'हमारी गोपनीयता नीति देखें' : 'View our privacy policy',
      onPress: () => router.push({ pathname: '/(main)/legal-document', params: { docType: 'privacy' } }),
    },
    {
      id: 4,
      title: t('profile.termsAndConditions'),
      icon: 'document-text-outline',
      description: language === 'hi' ? 'हमारी सेवा की शर्तें देखें' : 'View our terms and conditions',
      onPress: () => router.push({ pathname: '/(main)/legal-document', params: { docType: 'terms' } }),
    },
    {
      id: 5,
      title: t('profile.refundPolicy'),
      icon: 'cash-outline',
      description: language === 'hi' ? 'हमारी धनवापसी नीति देखें' : 'View our refund policy',
      onPress: () => router.push({ pathname: '/(main)/legal-document', params: { docType: 'refund' } }),
    },
    {
      id: 6,
      title: language === 'hi' ? 'सहायता और सहयोग' : 'Help & Support',
      icon: 'help-circle-outline',
      description: language === 'hi' ? 'सहायता प्राप्त करें और संपर्क करें' : 'Get help and contact support',
      onPress: () => Alert.alert(language === 'hi' ? 'सहायता' : 'Support', language === 'hi' ? 'हमारी सहायता टीम से संपर्क करें' : 'Contact our support team'),
    },
    {
      id: 7,
      title: t('profile.aboutUs'),
      icon: 'information-circle-outline',
      description: language === 'hi'
        ? `ऐप संस्करण ${Constants.expoConfig?.version || ''}`
        : `App version ${Constants.expoConfig?.version || ''}`,
      // Shows a short tag for the currently-running EAS Update after the
      // version - the last 4 characters of the update ID plus one letter for
      // the channel (P = production, D = preview, the .dev app's channel;
      // ? = anything else) - so a running update can still be matched
      // against the ID `eas update` prints, without showing users the full
      // ID or the raw channel name. Running the build embedded in the APK
      // (no OTA applied, so no update ID) shows the version only.
      onPress: () => {
        const appTitle = `${Constants.expoConfig?.name || 'Bhav Bhakti'} v${Constants.expoConfig?.version || ''}`;
        const updateId = Updates.isEmbeddedLaunch ? null : Updates.updateId;

        if (!updateId) {
          Alert.alert(t('profile.aboutUs'), appTitle);
          return;
        }

        const channelLetter =
          Updates.channel === 'production' ? 'P' : Updates.channel === 'preview' ? 'D' : '?';
        const publishedLine = `${language === 'hi' ? 'प्रकाशित' : 'Published'}: ${
          Updates.createdAt ? Updates.createdAt.toLocaleString() : (language === 'hi' ? 'अनुपलब्ध' : 'unavailable')
        }`;

        Alert.alert(
          t('profile.aboutUs'),
          `${appTitle} (${updateId.slice(-4)}${channelLetter})\n\n${publishedLine}`
        );
      },
    },
  ];

  return (
    <SafeAreaView style={styles.container}>
      <ScrollView showsVerticalScrollIndicator={false} contentContainerStyle={{ paddingBottom: contentPadding }}>
        {/* Header */}
        <View style={styles.header}>
          <Text variant="h3" weight="bold">
            {t('profile.title')}
          </Text>
          {!isPremium && (
            <TouchableOpacity
              style={styles.premiumButton}
              onPress={() => {
                logUpgradeCtaClicked({ source: 'header' });
                setShowPaywall(true);
              }}
            >
              <Ionicons name="star" size={16} color="#fff" />
              <Text variant="caption" style={styles.premiumText}>
                {t('home.upgradeToPremium')}
              </Text>
            </TouchableOpacity>
          )}
        </View>

        {/* Profile Card */}
        <View style={styles.profileCard}>
          <View style={styles.avatarContainer}>
            <View style={styles.avatar}>
              <Ionicons name="person" size={48} color="#9ca3af" />
            </View>
          </View>

          <View style={styles.profileInfo}>
            <Text variant="h4" weight="bold" align="center">
              {displayName || t('profile.defaultName')}
            </Text>
            {isGuest ? (
              <>
                <Text variant="body" color="secondary" align="center" style={styles.guestText}>
                  {supportId ? `${t('profile.guestLabel')} · ${supportId}` : t('profile.guestLabel')}
                </Text>
                <Text variant="caption" color="secondary" align="center" style={styles.guestNote}>
                  {t('profile.guestSavedOnDevice')}
                </Text>
              </>
            ) : (
              <Text variant="body" color="secondary" align="center">
                {user?.phoneNumber ? `${user.countryCode} ${user.phoneNumber}` : 'Phone User'}
              </Text>
            )}
          </View>

          {isPremium ? (
            <View style={styles.premiumBadge}>
              <Ionicons name="star" size={16} color="#fbbf24" />
              <Text variant="body" weight="semibold" style={styles.premiumBadgeText}>
                {language === 'hi' ? 'प्रीमियम सदस्य' : 'Premium Member'}
              </Text>
            </View>
          ) : (
            <TouchableOpacity
              style={styles.upgradeCard}
              onPress={() => {
                logUpgradeCtaClicked({ source: 'profile_card' });
                setShowPaywall(true);
              }}
            >
              <View style={styles.upgradeIcon}>
                <Ionicons name="star" size={24} color="#fbbf24" />
              </View>
              <View style={styles.upgradeText}>
                <Text variant="body" weight="semibold">
                  {t('home.upgradeToPremium')}
                </Text>
                <Text variant="caption" color="secondary">
                  {language === 'hi' ? 'सभी सुविधाएँ और सामग्री अनलॉक करें' : 'Unlock all features and content'}
                </Text>
              </View>
              <Ionicons name="chevron-forward" size={20} color="#9ca3af" />
            </TouchableOpacity>
          )}
        </View>

        {/* Account Section */}
        <View style={styles.section}>
          <Text variant="h4" weight="semibold" style={styles.sectionTitle}>
            {t('profile.accountInfo')}
          </Text>
          <View style={styles.optionsList}>
            {accountOptions.map((option) => (
              <TouchableOpacity
                key={option.id}
                style={styles.optionItem}
                onPress={option.onPress}
                activeOpacity={0.7}
              >
                <View style={styles.optionIcon}>
                  <Ionicons name={option.icon as any} size={20} color="#3b82f6" />
                </View>
                <View style={styles.optionContent}>
                  <Text variant="body" weight="medium">
                    {option.title}
                  </Text>
                  <Text variant="caption" color="secondary">
                    {option.description}
                  </Text>
                </View>
                <Ionicons name="chevron-forward" size={20} color="#9ca3af" />
              </TouchableOpacity>
            ))}
            {supportId && (
              <View style={[styles.optionItem, styles.optionItemStatic]}>
                <View style={styles.optionIcon}>
                  <Ionicons name="finger-print-outline" size={20} color="#3b82f6" />
                </View>
                <View style={styles.optionContent}>
                  <Text variant="body" weight="medium">
                    {language === 'hi' ? 'सहायता आईडी' : 'Support ID'}
                  </Text>
                  <Text variant="caption" color="secondary">
                    {language === 'hi'
                      ? 'सहायता से संपर्क करते समय इसे साझा करें'
                      : 'Share this when contacting support'}
                  </Text>
                </View>
                <Text variant="body" weight="semibold">
                  {supportId}
                </Text>
              </View>
            )}
          </View>
        </View>

        {/* App Settings Section */}
        <View style={styles.section}>
          <Text variant="h4" weight="semibold" style={styles.sectionTitle}>
            {t('profile.appSettings')}
          </Text>
          <View style={styles.optionsList}>
            {appOptions.map((option) => (
              <TouchableOpacity
                key={option.id}
                style={styles.optionItem}
                onPress={option.onPress}
                activeOpacity={0.7}
              >
                <View style={styles.optionIcon}>
                  <Ionicons name={option.icon as any} size={20} color="#3b82f6" />
                </View>
                <View style={styles.optionContent}>
                  <Text variant="body" weight="medium">
                    {option.title}
                  </Text>
                  <Text variant="caption" color="secondary">
                    {option.description}
                  </Text>
                </View>
                <Ionicons name="chevron-forward" size={20} color="#9ca3af" />
              </TouchableOpacity>
            ))}
          </View>
        </View>

        {/* Debug Section - .dev app variant only, structurally inert on production (see IS_TEST_ACCOUNT) */}
        {IS_TEST_ACCOUNT && (
          <View style={styles.section}>
            <Text variant="h4" weight="semibold" style={styles.sectionTitle}>
              Debug (.dev only)
            </Text>
            <View style={styles.optionsList}>
              <TouchableOpacity
                style={styles.optionItem}
                onPress={handleDebugShortSession}
                activeOpacity={0.7}
              >
                <View style={styles.optionIcon}>
                  <Ionicons name="timer-outline" size={20} color="#3b82f6" />
                </View>
                <View style={styles.optionContent}>
                  <Text variant="body" weight="medium">
                    Simulate ~10s session expiry
                  </Text>
                  <Text variant="caption" color="secondary">
                    Logs in with a fabricated token to test session-expiry handling
                  </Text>
                </View>
                <Ionicons name="chevron-forward" size={20} color="#9ca3af" />
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.optionItem}
                onPress={handleDebugForceLiveAuthFailure}
                activeOpacity={0.7}
              >
                <View style={styles.optionIcon}>
                  <Ionicons name="alert-circle-outline" size={20} color="#3b82f6" />
                </View>
                <View style={styles.optionContent}>
                  <Text variant="body" weight="medium">
                    Simulate live 401 (silent guest)
                  </Text>
                  <Text variant="caption" color="secondary">
                    Forces a real 401 from a protected endpoint - no prompt; Profile then shows the guest
                  </Text>
                </View>
                <Ionicons name="chevron-forward" size={20} color="#9ca3af" />
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.optionItem}
                onPress={handleDebugTestCrash}
                activeOpacity={0.7}
              >
                <View style={styles.optionIcon}>
                  <Ionicons name="skull-outline" size={20} color="#ef4444" />
                </View>
                <View style={styles.optionContent}>
                  <Text variant="body" weight="medium">
                    Test crash (Crashlytics)
                  </Text>
                  <Text variant="caption" color="secondary">
                    Force-closes the app immediately to send a real test crash report
                  </Text>
                </View>
                <Ionicons name="chevron-forward" size={20} color="#9ca3af" />
              </TouchableOpacity>
              <TouchableOpacity
                style={styles.optionItem}
                onPress={handleDebugShowTestAd}
                disabled={isTestAdRunning}
                activeOpacity={0.7}
              >
                <View style={styles.optionIcon}>
                  <Ionicons name="play-circle-outline" size={20} color="#3b82f6" />
                </View>
                <View style={styles.optionContent}>
                  <Text variant="body" weight="medium">
                    {isTestAdRunning ? 'Loading test ad...' : 'Show test ad'}
                  </Text>
                  <Text variant="caption" color="secondary">
                    Loads and shows one Google test ad (no unlock, no backend call)
                  </Text>
                </View>
                <Ionicons name="chevron-forward" size={20} color="#9ca3af" />
              </TouchableOpacity>
              <View style={[styles.optionItem, styles.optionItemStatic]}>
                <View style={styles.optionIcon}>
                  <Ionicons name="cloud-offline-outline" size={20} color="#3b82f6" />
                </View>
                <View style={styles.optionContent}>
                  <Text variant="body" weight="medium">
                    Simulate no ad
                  </Text>
                  <Text variant="caption" color="secondary">
                    The next ad load fails (tests the no_fill path); turns itself off after
                  </Text>
                </View>
                <Switch value={simulateNoAd} onValueChange={setSimulateNoAd} />
              </View>
              <NotificationDebugRow />
              {/* Phone OTP through MSG91's widget on the dev backend (Subscription OTP Plan, 2026-12-08) */}
              <PhoneOtpTestDebugRow />
              {/* What the update prompt sees on this phone - "older" means
                  the build has no expo-application (v7 or lower). */}
              <View style={[styles.optionItem, styles.optionItemStatic]}>
                <View style={styles.optionIcon}>
                  <Ionicons name="arrow-up-circle-outline" size={20} color="#3b82f6" />
                </View>
                <View style={styles.optionContent}>
                  <Text variant="body" weight="medium">
                    Update prompt
                  </Text>
                  <Text variant="caption" color="secondary">
                    {`Installed build: ${getInstalledBuild() ?? 'unknown'} · prompt ${
                      isUpdatePromptAllowedOnThisBuild() ? 'allowed' : 'off'
                    } on this build`}
                  </Text>
                </View>
              </View>
            </View>
          </View>
        )}

      </ScrollView>

      {/* Language Selection Modal */}
      <Modal
        visible={showLanguageModal}
        animationType="slide"
        presentationStyle="pageSheet"
        onRequestClose={() => setShowLanguageModal(false)}
      >
        <SafeAreaView style={styles.modalContainer}>
          <View style={styles.modalHeader}>
            <TouchableOpacity
              onPress={() => setShowLanguageModal(false)}
              style={styles.modalCloseButton}
            >
              <Ionicons name="close" size={24} color="#6b7280" />
            </TouchableOpacity>
            <Text variant="h4" weight="bold" style={styles.modalTitle}>
              {t('profile.language')}
            </Text>
            <View style={styles.modalSpacer} />
          </View>

          <View style={styles.languageList}>
            {languages.map((lang) => (
              <TouchableOpacity
                key={lang.code}
                style={[
                  styles.languageOption,
                  language === lang.code && styles.languageOptionSelected
                ]}
                onPress={() => {
                  setLanguage(lang.code);
                  setShowLanguageModal(false);
                  // Language will automatically update throughout the app due to Zustand store
                }}
              >
                <Text
                  variant="body"
                  weight={language === lang.code ? "semibold" : "medium"}
                  style={[
                    styles.languageOptionText,
                    language === lang.code && styles.languageOptionTextSelected
                  ]}
                >
                  {lang.name}
                </Text>
                {language === lang.code && (
                  <Ionicons name="checkmark" size={20} color="#3b82f6" />
                )}
              </TouchableOpacity>
            ))}
          </View>
        </SafeAreaView>
      </Modal>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'transparent',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 24,
    paddingVertical: 20,
    backgroundColor: 'transparent',
  },
  premiumButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#fbbf24',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
    gap: 4,
  },
  premiumText: {
    color: '#fff',
    fontWeight: '600',
  },
  profileCard: {
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    marginHorizontal: 24,
    marginTop: 24,
    borderRadius: 16,
    padding: 24,
    alignItems: 'center',
    borderWidth: 1,
    borderColor: 'rgba(229, 231, 235, 0.3)',
  },
  avatarContainer: {
    position: 'relative',
    marginBottom: 16,
  },
  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
    backgroundColor: 'rgba(243, 244, 246, 0.5)',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 3,
    borderColor: '#fff',
  },
  profileInfo: {
    alignItems: 'center',
    marginBottom: 16,
  },
  premiumBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(254, 243, 199, 0.8)',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    gap: 6,
  },
  premiumBadgeText: {
    color: '#92400e',
  },
  upgradeCard: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: 'rgba(249, 250, 251, 0.3)',
    padding: 16,
    borderRadius: 12,
    width: '100%',
    gap: 12,
  },
  upgradeIcon: {
    width: 48,
    height: 48,
    borderRadius: 24,
    backgroundColor: 'rgba(254, 243, 199, 0.8)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  upgradeText: {
    flex: 1,
  },
  section: {
    marginTop: 32,
    paddingHorizontal: 24,
  },
  sectionTitle: {
    marginBottom: 16,
  },
  optionsList: {
    backgroundColor: 'rgba(255, 255, 255, 0.1)',
    borderRadius: 12,
    overflow: 'hidden',
    borderWidth: 1,
    borderColor: 'rgba(229, 231, 235, 0.3)',
  },
  optionItem: {
    flexDirection: 'row',
    alignItems: 'center',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: 'rgba(229, 231, 235, 0.3)',
  },
  optionItemStatic: {
    borderBottomWidth: 0,
  },
  optionIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: 'rgba(219, 234, 254, 0.5)',
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: 12,
  },
  optionContent: {
    flex: 1,
  },
  // Width + lineHeight/minHeight floors: the CLAUDE.md §71 Devanagari fix.
  guestText: {
    width: '100%',
    lineHeight: 24,
    minHeight: 24,
  },
  guestNote: {
    width: '100%',
    lineHeight: 20,
    minHeight: 20,
    marginTop: 4,
  },
  // Language Modal Styles
  modalContainer: {
    flex: 1,
    backgroundColor: '#f9fafb',
  },
  modalHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 20,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#e5e7eb',
    backgroundColor: '#fff',
  },
  modalCloseButton: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#f3f4f6',
    alignItems: 'center',
    justifyContent: 'center',
  },
  modalTitle: {
    flex: 1,
    textAlign: 'center',
    color: '#1f2937',
  },
  modalSpacer: {
    width: 40,
  },
  languageList: {
    padding: 20,
  },
  languageOption: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingVertical: 16,
    paddingHorizontal: 20,
    backgroundColor: '#fff',
    borderRadius: 12,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#e5e7eb',
  },
  languageOptionSelected: {
    backgroundColor: '#eff6ff',
    borderColor: '#3b82f6',
  },
  languageOptionText: {
    fontSize: 16,
    color: '#374151',
  },
  languageOptionTextSelected: {
    color: '#3b82f6',
  },
});
