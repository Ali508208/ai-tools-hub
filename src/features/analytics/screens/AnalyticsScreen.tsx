// ─────────────────────────────────────────────────────────────────
// AnalyticsScreen — Usage analytics, charts, subscription plan
// ─────────────────────────────────────────────────────────────────
import React from "react";
import { ScrollView, StatusBar, StyleSheet, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

import { useTheme } from "../../../core/theme/ThemeProvider";
import { useLanguage } from "../../../core/localization/LanguageProvider";
import { useAppStore } from "../../../store/useAppStore";
import { Strings } from "../../../core/constants/strings";
import {
  TOOL_USAGE_STATS,
  WEEKLY_USAGE,
} from "../../../core/constants/dummyData";
import {
  AppButton,
  AppCard,
  AppText,
  BadgeChip,
} from "../../../core/components";
import { BarChart } from "../components/BarChart";
import { PieChart } from "../components/PieChart";

const PRO_FEATURES = [
  Strings.analyticsProFeature1,
  Strings.analyticsProFeature2,
  Strings.analyticsProFeature3,
];

const AnalyticsScreen: React.FC = () => {
  const { theme } = useTheme();
  const { t } = useLanguage();
  const styles = makeStyles(theme);

  const subscriptionPlan = useAppStore((s) => s.subscriptionPlan);
  const setSubscriptionPlan = useAppStore((s) => s.setSubscriptionPlan);

  const weeklyTotal = WEEKLY_USAGE.reduce((acc, cur) => acc + cur.count, 0);
  const isPro = subscriptionPlan === "pro" || subscriptionPlan === "enterprise";

  const planLabel =
    subscriptionPlan === "free"
      ? t(Strings.analyticsPlanFree)
      : subscriptionPlan === "pro"
        ? t(Strings.analyticsPlanPro)
        : t(Strings.analyticsPlanEnterprise);

  const planColor =
    subscriptionPlan === "free"
      ? theme.colors.textSecondary
      : subscriptionPlan === "pro"
        ? theme.colors.primary
        : theme.colors.warning;

  return (
    <SafeAreaView style={styles.safeArea} edges={["top", "left", "right"]}>
      <StatusBar
        barStyle={theme.mode === "dark" ? "light-content" : "dark-content"}
        backgroundColor={theme.colors.background}
      />

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        {/* ── Page Title ──────────────────────────────── */}
        <View style={styles.titleSection}>
          <AppText
            variant="headlineMedium"
            weight="bold"
            color={theme.colors.text}
          >
            {t(Strings.analyticsTitle)}
          </AppText>
          <AppText variant="bodySmall" color={theme.colors.textSecondary}>
            {t(Strings.analyticsThisWeek)}: {weeklyTotal}{" "}
            {t(Strings.analyticsQueries)}
          </AppText>
        </View>

        {/* ── Weekly Usage Chart ──────────────────────── */}
        <AppCard style={styles.chartCard}>
          <View style={styles.chartHeader}>
            <AppText
              variant="titleMedium"
              weight="semibold"
              color={theme.colors.text}
            >
              {t(Strings.analyticsWeeklyUsage)}
            </AppText>
            <AppText variant="labelMedium" color={theme.colors.textSecondary}>
              Last 7 days
            </AppText>
          </View>
          <BarChart data={WEEKLY_USAGE} color={theme.colors.primary} />
        </AppCard>

        {/* ── Tool Breakdown Chart ────────────────────── */}
        <AppCard style={styles.chartCard}>
          <AppText
            variant="titleMedium"
            weight="semibold"
            color={theme.colors.text}
            style={styles.sectionTitle}
          >
            {t(Strings.analyticsToolBreakdown)}
          </AppText>
          <PieChart data={TOOL_USAGE_STATS} />
        </AppCard>

        {/* ── Subscription Card ───────────────────────── */}
        <View
          style={[
            styles.planCard,
            {
              backgroundColor: isPro
                ? theme.colors.primary
                : theme.colors.cardBackground,
              borderColor: isPro ? theme.colors.primary : theme.colors.border,
            },
          ]}
        >
          <View style={styles.planHeader}>
            <View>
              <AppText
                variant="labelMedium"
                weight="medium"
                color={
                  isPro ? "rgba(255,255,255,0.7)" : theme.colors.textSecondary
                }
              >
                {t(Strings.analyticsSubscription)}
              </AppText>
              <View style={styles.planBadgeRow}>
                <AppText
                  variant="headlineSmall"
                  weight="bold"
                  color={isPro ? "#fff" : theme.colors.text}
                >
                  {planLabel}
                </AppText>
                {isPro ? (
                  <BadgeChip
                    label="★ Active"
                    color="#fff"
                    backgroundColor="rgba(255,255,255,0.2)"
                  />
                ) : null}
              </View>
            </View>

            {!isPro ? (
              <AppText variant="displaySmall">🔓</AppText>
            ) : (
              <AppText variant="displaySmall">⭐</AppText>
            )}
          </View>

          {/* Plan features list */}
          <View style={styles.featuresList}>
            {PRO_FEATURES.map((featureKey) => (
              <View key={featureKey} style={styles.featureRow}>
                <AppText
                  variant="labelMedium"
                  color={isPro ? "#fff" : theme.colors.success}
                >
                  ✓
                </AppText>
                <AppText
                  variant="bodySmall"
                  color={isPro ? "rgba(255,255,255,0.9)" : theme.colors.text}
                >
                  {t(featureKey)}
                </AppText>
              </View>
            ))}
          </View>

          {/* Action buttons */}
          {!isPro ? (
            <AppButton
              label={t(Strings.analyticsUpgrade)}
              onPress={() => setSubscriptionPlan("pro")}
              variant="primary"
              fullWidth
              style={styles.upgradeBtn}
            />
          ) : (
            <AppButton
              label="Manage Subscription"
              onPress={() => setSubscriptionPlan("free")}
              variant="ghost"
              fullWidth
              style={styles.manageBtn}
              textStyle={{ color: "rgba(255,255,255,0.7)" }}
            />
          )}
        </View>

        <View style={styles.bottomPad} />
      </ScrollView>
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
    titleSection: {
      paddingTop: theme.spacing.sm,
      gap: 2,
    },
    chartCard: {
      gap: theme.spacing.md,
    },
    chartHeader: {
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
    },
    sectionTitle: {},
    planCard: {
      borderRadius: theme.borderRadius.xl,
      borderWidth: 1,
      padding: theme.spacing.lg,
      gap: theme.spacing.md,
      ...(theme.shadows.lg as object),
    },
    planHeader: {
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "flex-start",
    },
    planBadgeRow: {
      flexDirection: "row",
      alignItems: "center",
      gap: theme.spacing.sm,
      marginTop: 2,
    },
    featuresList: {
      gap: theme.spacing.xs,
    },
    featureRow: {
      flexDirection: "row",
      gap: theme.spacing.sm,
      alignItems: "flex-start",
    },
    upgradeBtn: {
      backgroundColor: "#fff",
      marginTop: theme.spacing.xs,
    },
    manageBtn: {
      marginTop: theme.spacing.xs,
    },
    bottomPad: {
      height: theme.spacing.xl,
    },
  });

export default AnalyticsScreen;
