// ─────────────────────────────────────────────────────────────────
// DashboardScreen — Main home screen
// ─────────────────────────────────────────────────────────────────
import React, { useCallback, useRef } from "react";
import {
  Animated,
  FlatList,
  Platform,
  RefreshControl,
  ScrollView,
  StatusBar,
  StyleSheet,
  TouchableOpacity,
  View,
} from "react-native";
import { useNavigation } from "@react-navigation/native";
import type { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { SafeAreaView } from "react-native-safe-area-context";

import { useTheme } from "../../../core/theme/ThemeProvider";
import { useLanguage } from "../../../core/localization/LanguageProvider";
import { useAppStore } from "../../../store/useAppStore";
import { Strings } from "../../../core/constants/strings";
import { AI_TOOLS, DUMMY_USER } from "../../../core/constants/dummyData";
import { AppCard, AppText } from "../../../core/components";
import { getGreetingKey } from "../../../core/utils/helpers";

import { UsageStatCard } from "../components/UsageStatCard";
import { AIToolCard } from "../components/AIToolCard";
import { ActivityListItem } from "../components/ActivityListItem";

import type { AITool, RootStackParamList } from "../../../core/types";

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

const DashboardScreen: React.FC = () => {
  const { theme } = useTheme();
  const { t } = useLanguage();
  const navigation = useNavigation<NavigationProp>();
  const styles = makeStyles(theme);

  const usageStats = useAppStore((s) => s.usageStats);
  const recentActivity = useAppStore((s) => s.recentActivity);

  const [refreshing, setRefreshing] = React.useState(false);
  const headerAnim = useRef(new Animated.Value(0)).current;

  const greetingKey = getGreetingKey();
  const greetingStringKey =
    greetingKey === "Morning"
      ? Strings.dashboardGreetingMorning
      : greetingKey === "Afternoon"
        ? Strings.dashboardGreetingAfternoon
        : Strings.dashboardGreetingEvening;

  const handleToolPress = useCallback(
    (tool: AITool) => {
      navigation.navigate(tool.route as keyof RootStackParamList);
    },
    [navigation],
  );

  const handleRefresh = useCallback(() => {
    setRefreshing(true);
    setTimeout(() => setRefreshing(false), 1200);
  }, []);

  React.useEffect(() => {
    Animated.timing(headerAnim, {
      toValue: 1,
      duration: 500,
      useNativeDriver: true,
    }).start();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <SafeAreaView style={[styles.safeArea]} edges={["top", "left", "right"]}>
      <StatusBar
        barStyle={theme.mode === "dark" ? "light-content" : "dark-content"}
        backgroundColor={theme.colors.background}
      />

      <ScrollView
        style={styles.scroll}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={handleRefresh}
            tintColor={theme.colors.primary}
            colors={[theme.colors.primary]}
          />
        }
      >
        {/* ── Header / Greeting ──────────────────────────────── */}
        <Animated.View
          style={[
            styles.header,
            {
              opacity: headerAnim,
              transform: [
                {
                  translateY: headerAnim.interpolate({
                    inputRange: [0, 1],
                    outputRange: [-20, 0],
                  }),
                },
              ],
            },
          ]}
        >
          <View style={styles.greetingRow}>
            <View style={styles.greetingText}>
              <AppText variant="bodyMedium" color={theme.colors.textSecondary}>
                {t(greetingStringKey)},
              </AppText>
              <AppText
                variant="headlineMedium"
                weight="bold"
                color={theme.colors.text}
              >
                {DUMMY_USER.name.split(" ")[0]} 👋
              </AppText>
              <AppText
                variant="bodySmall"
                color={theme.colors.textSecondary}
                style={styles.greetingSubtitle}
              >
                {t(Strings.dashboardSubtitle)}
              </AppText>
            </View>

            {/* Avatar */}
            <View
              style={[
                styles.avatar,
                {
                  backgroundColor: theme.colors.primary + "20",
                  borderColor: theme.colors.primary + "40",
                },
              ]}
            >
              <AppText variant="headlineSmall">👤</AppText>
            </View>
          </View>
        </Animated.View>

        {/* ── Usage Stats Grid ───────────────────────────────── */}
        <View style={styles.section}>
          <AppText
            variant="titleLarge"
            weight="semibold"
            color={theme.colors.text}
            style={styles.sectionTitle}
          >
            {t(Strings.dashboardUsageStats)}
          </AppText>

          <View style={styles.statsGrid}>
            {usageStats.map((stat, index) => (
              <UsageStatCard key={stat.label} stat={stat} index={index} />
            ))}
          </View>
        </View>

        {/* ── AI Tools Grid ─────────────────────────────────── */}
        <View style={styles.section}>
          <AppText
            variant="titleLarge"
            weight="semibold"
            color={theme.colors.text}
            style={styles.sectionTitle}
          >
            {t(Strings.dashboardAiTools)}
          </AppText>

          <View style={styles.toolsGrid}>
            {AI_TOOLS.map((tool, index) => (
              <AIToolCard
                key={tool.id}
                tool={tool}
                onPress={handleToolPress}
                isNew={index === 3}
              />
            ))}
          </View>
        </View>

        {/* ── Recent Activity ───────────────────────────────── */}
        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <AppText
              variant="titleLarge"
              weight="semibold"
              color={theme.colors.text}
            >
              {t(Strings.dashboardRecentActivity)}
            </AppText>
            <TouchableOpacity activeOpacity={0.7}>
              <AppText
                variant="labelLarge"
                weight="medium"
                color={theme.colors.primary}
              >
                {t(Strings.dashboardViewAll)}
              </AppText>
            </TouchableOpacity>
          </View>

          <AppCard padding="none" style={styles.activityCard}>
            {recentActivity.slice(0, 5).map((item, idx) => (
              <View key={item.id}>
                <View style={styles.activityItemPadded}>
                  <ActivityListItem item={item} />
                </View>
                {idx < Math.min(recentActivity.length, 5) - 1 ? (
                  <View
                    style={[
                      styles.divider,
                      { backgroundColor: theme.colors.divider },
                    ]}
                  />
                ) : null}
              </View>
            ))}
          </AppCard>
        </View>

        {/* Bottom padding */}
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
    scroll: {
      flex: 1,
    },
    content: {
      paddingHorizontal: theme.spacing.md,
    },
    header: {
      paddingTop: theme.spacing.md,
      paddingBottom: theme.spacing.sm,
    },
    greetingRow: {
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "flex-start",
    },
    greetingText: {
      flex: 1,
      gap: 2,
    },
    greetingSubtitle: {
      marginTop: 2,
    },
    avatar: {
      width: 52,
      height: 52,
      borderRadius: 26,
      alignItems: "center",
      justifyContent: "center",
      borderWidth: 2,
    },
    section: {
      marginTop: theme.spacing.lg,
      gap: theme.spacing.sm,
    },
    sectionTitle: {},
    sectionHeader: {
      flexDirection: "row",
      justifyContent: "space-between",
      alignItems: "center",
    },
    statsGrid: {
      flexDirection: "row",
      flexWrap: "wrap",
      gap: theme.spacing.sm,
    },
    toolsGrid: {
      gap: theme.spacing.sm,
    },
    activityCard: {
      overflow: "hidden",
    },
    activityItemPadded: {
      paddingHorizontal: theme.spacing.md,
    },
    divider: {
      height: 1,
      marginLeft: theme.spacing.md + 40 + 12,
    },
    bottomPad: {
      height: theme.spacing.xl,
    },
  });

export default DashboardScreen;
