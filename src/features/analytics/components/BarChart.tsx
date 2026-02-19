// ─────────────────────────────────────────────────────────────────
// BarChart — simple animated bar chart using React Native Views
// (no third-party chart library needed — clean custom implementation)
// ─────────────────────────────────────────────────────────────────
import React, { useEffect, useRef } from "react";
import { Animated, StyleSheet, View } from "react-native";
import { useTheme } from "../../../core/theme/ThemeProvider";
import { AppText } from "../../../core/components";
import type { WeeklyUsage } from "../../../core/types";

interface BarChartProps {
  data: WeeklyUsage[];
  color?: string;
}

const CHART_HEIGHT = 120;

export const BarChart: React.FC<BarChartProps> = ({ data, color }) => {
  const { theme } = useTheme();
  const barColor = color ?? theme.colors.primary;
  const maxValue = Math.max(...data.map((d) => d.count), 1);

  const animations = data.map(() => useRef(new Animated.Value(0)).current);

  useEffect(() => {
    const anims = animations.map((anim, i) =>
      Animated.timing(anim, {
        toValue: 1,
        duration: 500,
        delay: i * 60,
        useNativeDriver: false,
      }),
    );
    Animated.parallel(anims).start();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <View style={styles.container}>
      {data.map((item, i) => {
        const heightPct = item.count / maxValue;
        const barHeight = animations[i].interpolate({
          inputRange: [0, 1],
          outputRange: [0, CHART_HEIGHT * heightPct],
        });

        return (
          <View key={item.day} style={styles.barWrapper}>
            <AppText
              variant="labelSmall"
              weight="semibold"
              color={theme.colors.textSecondary}
            >
              {item.count}
            </AppText>

            <View style={[styles.barTrack, { height: CHART_HEIGHT }]}>
              <Animated.View
                style={[
                  styles.bar,
                  {
                    height: barHeight,
                    backgroundColor: barColor,
                    opacity: 0.85,
                  },
                ]}
              />
            </View>

            <AppText variant="labelSmall" color={theme.colors.textSecondary}>
              {item.day}
            </AppText>
          </View>
        );
      })}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "flex-end",
    justifyContent: "space-between",
    paddingHorizontal: 4,
    paddingTop: 8,
    gap: 4,
  },
  barWrapper: {
    flex: 1,
    alignItems: "center",
    gap: 4,
  },
  barTrack: {
    width: "100%",
    justifyContent: "flex-end",
    alignItems: "center",
  },
  bar: {
    width: "80%",
    borderRadius: 4,
    borderTopLeftRadius: 6,
    borderTopRightRadius: 6,
    minHeight: 4,
  },
});
