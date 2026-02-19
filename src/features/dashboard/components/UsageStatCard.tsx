// ─────────────────────────────────────────────────────────────────
// UsageStatCard — animated stat card for dashboard
// ─────────────────────────────────────────────────────────────────
import React, { useEffect, useRef } from "react";
import { Animated, StyleSheet, View } from "react-native";
import { useTheme } from "../../../core/theme/ThemeProvider";
import { AppCard, AppText } from "../../../core/components";
import { changeColor, formatNumber } from "../../../core/utils/helpers";
import type { UsageStat } from "../../../core/types";

interface UsageStatCardProps {
  stat: UsageStat;
  index: number;
}

export const UsageStatCard: React.FC<UsageStatCardProps> = ({
  stat,
  index,
}) => {
  const { theme } = useTheme();
  const slideAnim = useRef(new Animated.Value(30)).current;
  const fadeAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.parallel([
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 400,
        delay: index * 80,
        useNativeDriver: true,
      }),
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 400,
        delay: index * 80,
        useNativeDriver: true,
      }),
    ]).start();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const isPositive = stat.change >= 0;
  const trendColor = changeColor(stat.change);
  const trendIcon = isPositive ? "↑" : "↓";

  return (
    <Animated.View
      style={[
        styles.wrapper,
        { opacity: fadeAnim, transform: [{ translateY: slideAnim }] },
      ]}
    >
      <AppCard style={styles.card}>
        <AppText
          variant="labelMedium"
          color={theme.colors.textSecondary}
          weight="medium"
          numberOfLines={1}
        >
          {stat.label}
        </AppText>

        <View style={styles.valueRow}>
          <AppText
            variant="headlineLarge"
            weight="bold"
            color={theme.colors.text}
          >
            {formatNumber(stat.value)}
          </AppText>
          <AppText
            variant="labelSmall"
            color={theme.colors.textSecondary}
            style={styles.unit}
          >
            {stat.unit}
          </AppText>
        </View>

        <View style={styles.trendRow}>
          <AppText variant="labelSmall" weight="semibold" color={trendColor}>
            {trendIcon} {Math.abs(stat.change)}%
          </AppText>
          <AppText variant="labelSmall" color={theme.colors.textSecondary}>
            {" "}
            vs yesterday
          </AppText>
        </View>
      </AppCard>
    </Animated.View>
  );
};

const styles = StyleSheet.create({
  wrapper: {
    flex: 1,
    minWidth: "45%",
  },
  card: {
    gap: 4,
  },
  valueRow: {
    flexDirection: "row",
    alignItems: "flex-end",
    gap: 4,
    marginTop: 4,
  },
  unit: {
    marginBottom: 3,
  },
  trendRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: 4,
  },
});
