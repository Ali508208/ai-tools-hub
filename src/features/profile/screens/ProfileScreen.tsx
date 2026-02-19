// ─────────────────────────────────────────────────────────────────
// ProfileScreen — User profile, settings, theme & language toggles
// ─────────────────────────────────────────────────────────────────
import React, { useState } from "react";
import { ScrollView, StatusBar, StyleSheet, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { useTheme } from "../../../core/theme/ThemeProvider";
import { useLanguage } from "../../../core/localization/LanguageProvider";
import { useAppStore } from "../../../store/useAppStore";
import { Strings } from "../../../core/constants/strings";
import { DUMMY_USER } from "../../../core/constants/dummyData";
import {
  AppCard,
  AppModal,
  AppText,
  BadgeChip,
} from "../../../core/components";
import { ProfileSettingRow } from "../components/ProfileSettingRow";

const APP_VERSION = "1.0.0 (build 42)";

const ProfileScreen: React.FC = () => {
  const { theme, isDark, toggleTheme } = useTheme();
  const { t, language, setLanguage } = useLanguage();
  const styles = makeStyles(theme);

  const subscriptionPlan = useAppStore((s) => s.subscriptionPlan);
  const [showLogoutModal, setShowLogoutModal] = useState(false);
  const [loggedOut, setLoggedOut] = useState(false);

  const planLabel =
    subscriptionPlan === "free"
      ? t(Strings.analyticsPlanFree)
      : subscriptionPlan === "pro"
        ? t(Strings.analyticsPlanPro)
        : t(Strings.analyticsPlanEnterprise);

  const planColor =
    subscriptionPlan === "free"
      ? theme.colors.textSecondary
      : theme.colors.primary;

  const handleLogout = () => {
    setShowLogoutModal(false);
    setLoggedOut(true);
    // Reset logout for demo purposes after 2s
    setTimeout(() => setLoggedOut(false), 2000);
  };

  const toggleLanguageHandler = () => {
    setLanguage(language === "en" ? "es" : "en");
  };

  if (loggedOut) {
    return (
      <SafeAreaView style={styles.safeArea}>
        <View style={styles.loggedOutContainer}>
          <AppText variant="displayMedium" align="center">
            👋
          </AppText>
          <AppText
            variant="headlineMedium"
            weight="bold"
            align="center"
            color={theme.colors.text}
          >
            Logged Out
          </AppText>
          <AppText
            variant="bodyMedium"
            align="center"
            color={theme.colors.textSecondary}
          >
            (Demo mode — restoring session...)
          </AppText>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safeArea} edges={["top", "left", "right"]}>
      <StatusBar
        barStyle={isDark ? "light-content" : "dark-content"}
        backgroundColor={theme.colors.background}
      />

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        {/* ── Profile Card ─────────────────────────────── */}
        <AppCard style={styles.profileCard}>
          <View style={styles.profileRow}>
            {/* Avatar */}
            <View
              style={[
                styles.avatarCircle,
                { backgroundColor: theme.colors.primary + "18" },
              ]}
            >
              <AppText variant="displaySmall">👤</AppText>
            </View>

            {/* Info */}
            <View style={styles.profileInfo}>
              <View style={styles.nameRow}>
                <AppText
                  variant="headlineSmall"
                  weight="bold"
                  color={theme.colors.text}
                >
                  {DUMMY_USER.name}
                </AppText>
                <BadgeChip
                  label={planLabel}
                  color={planColor}
                  backgroundColor={planColor + "15"}
                />
              </View>
              <AppText variant="bodySmall" color={theme.colors.textSecondary}>
                {DUMMY_USER.email}
              </AppText>
              <AppText variant="labelSmall" color={theme.colors.textDisabled}>
                {t(Strings.profileJoined)} {DUMMY_USER.joinedDate}
              </AppText>
            </View>
          </View>
        </AppCard>

        {/* ── Appearance ───────────────────────────────── */}
        <View style={styles.settingsSection}>
          <AppText
            variant="labelLarge"
            weight="semibold"
            color={theme.colors.textSecondary}
            style={styles.sectionLabel}
          >
            {t(Strings.profileTheme).toUpperCase()}
          </AppText>

          <AppCard padding="none" style={styles.settingsCard}>
            <View style={styles.settingsPadded}>
              <ProfileSettingRow
                icon="🌙"
                label={t(Strings.profileThemeDark)}
                showToggle
                toggleValue={isDark}
                onToggle={toggleTheme}
                showArrow={false}
                tintColor={theme.colors.primary}
              />
              <ProfileSettingRow
                icon="🌐"
                label={t(Strings.profileLanguage)}
                value={
                  language === "en"
                    ? t(Strings.profileLanguageEnglish)
                    : t(Strings.profileLanguageSpanish)
                }
                onPress={toggleLanguageHandler}
                tintColor={theme.colors.secondary}
              />
            </View>
          </AppCard>
        </View>

        {/* ── Account ──────────────────────────────────── */}
        <View style={styles.settingsSection}>
          <AppText
            variant="labelLarge"
            weight="semibold"
            color={theme.colors.textSecondary}
            style={styles.sectionLabel}
          >
            ACCOUNT
          </AppText>

          <AppCard padding="none" style={styles.settingsCard}>
            <View style={styles.settingsPadded}>
              <ProfileSettingRow
                icon="✏️"
                label={t(Strings.profileEditProfile)}
                onPress={() => {}}
                tintColor={theme.colors.info}
              />
              <ProfileSettingRow
                icon="⭐"
                label={t(Strings.profileUpgrade)}
                value={planLabel}
                onPress={() => {}}
                tintColor={theme.colors.warning}
              />
              <ProfileSettingRow
                icon="🔔"
                label={t(Strings.profileNotifications)}
                onPress={() => {}}
                tintColor={theme.colors.warning}
              />
              <ProfileSettingRow
                icon="🔒"
                label={t(Strings.profilePrivacy)}
                onPress={() => {}}
                showArrow
              />
            </View>
          </AppCard>
        </View>

        {/* ── Support ──────────────────────────────────── */}
        <View style={styles.settingsSection}>
          <AppText
            variant="labelLarge"
            weight="semibold"
            color={theme.colors.textSecondary}
            style={styles.sectionLabel}
          >
            SUPPORT
          </AppText>

          <AppCard padding="none" style={styles.settingsCard}>
            <View style={styles.settingsPadded}>
              <ProfileSettingRow
                icon="❓"
                label={t(Strings.profileHelp)}
                onPress={() => {}}
                tintColor={theme.colors.info}
              />
              <ProfileSettingRow
                icon="⭐"
                label={t(Strings.profileRateApp)}
                onPress={() => {}}
                tintColor={theme.colors.warning}
              />
              <ProfileSettingRow
                icon="ℹ️"
                label={t(Strings.profileAppVersion)}
                value={APP_VERSION}
                showArrow={false}
              />
            </View>
          </AppCard>
        </View>

        {/* ── Logout ───────────────────────────────────── */}
        <AppCard padding="none" style={styles.settingsCard}>
          <View style={styles.settingsPadded}>
            <ProfileSettingRow
              icon="🚪"
              label={t(Strings.profileLogout)}
              onPress={() => setShowLogoutModal(true)}
              isDestructive
              showArrow={false}
            />
          </View>
        </AppCard>

        {/* App signature */}
        <AppText
          variant="labelSmall"
          color={theme.colors.textDisabled}
          align="center"
          style={styles.footer}
        >
          AI Tools Hub · Version {APP_VERSION.split(" ")[0]}
          {"\n"}Built for portfolio demonstration
        </AppText>

        <View style={styles.bottomPad} />
      </ScrollView>

      {/* ── Logout confirmation modal ──────────────────── */}
      <AppModal
        visible={showLogoutModal}
        title={t(Strings.profileLogoutConfirm)}
        message={t(Strings.profileLogoutMessage)}
        confirmLabel={t(Strings.profileLogoutYes)}
        cancelLabel={t(Strings.profileLogoutNo)}
        onConfirm={handleLogout}
        onCancel={() => setShowLogoutModal(false)}
        destructive
      />
    </SafeAreaView>
  );
};

const makeStyles = (theme: ReturnType<typeof useTheme>["theme"]) =>
  StyleSheet.create({
    safeArea: {
      flex: 1,
      backgroundColor: theme.colors.background,
    },
    scroll: { flex: 1 },
    content: {
      padding: theme.spacing.md,
      gap: theme.spacing.md,
    },
    profileCard: {
      marginTop: theme.spacing.sm,
    },
    profileRow: {
      flexDirection: "row",
      alignItems: "center",
      gap: theme.spacing.md,
    },
    avatarCircle: {
      width: 72,
      height: 72,
      borderRadius: 36,
      alignItems: "center",
      justifyContent: "center",
      flexShrink: 0,
    },
    profileInfo: {
      flex: 1,
      gap: 2,
    },
    nameRow: {
      flexDirection: "row",
      alignItems: "center",
      gap: theme.spacing.sm,
      flexWrap: "wrap",
    },
    settingsSection: {
      gap: theme.spacing.xs,
    },
    sectionLabel: {
      paddingHorizontal: theme.spacing.xs,
      letterSpacing: 1,
    },
    settingsCard: {
      overflow: "hidden",
    },
    settingsPadded: {
      paddingHorizontal: theme.spacing.md,
    },
    footer: {
      lineHeight: 20,
      marginTop: theme.spacing.sm,
    },
    loggedOutContainer: {
      flex: 1,
      alignItems: "center",
      justifyContent: "center",
      gap: theme.spacing.md,
      padding: theme.spacing.xl,
    },
    bottomPad: {
      height: theme.spacing.xl,
    },
  });

export default ProfileScreen;
