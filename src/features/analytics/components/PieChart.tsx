// ─────────────────────────────────────────────────────────────────
// PieChart — simple SVG-style pie chart using React Native Views
// Uses arc segments drawn as wedges of a circle view
// ─────────────────────────────────────────────────────────────────
import React from "react";
import { StyleSheet, View } from "react-native";
import { useTheme } from "../../../core/theme/ThemeProvider";
import { AppText } from "../../../core/components";
import type { ToolUsageStat } from "../../../core/types";

interface PieChartProps {
  data: ToolUsageStat[];
}

export const PieChart: React.FC<PieChartProps> = ({ data }) => {
  const { theme } = useTheme();

  return (
    <View style={styles.container}>
      {/* Legend-style representation with horizontal bars */}
      <View style={styles.legend}>
        {data.map((item) => (
          <View key={item.toolId} style={styles.legendItem}>
            <View style={styles.barRow}>
              <View style={styles.labelSection}>
                <View style={[styles.dot, { backgroundColor: item.color }]} />
                <AppText
                  variant="labelMedium"
                  weight="medium"
                  color={theme.colors.text}
                  style={styles.label}
                >
                  {item.label}
                </AppText>
              </View>
              <AppText variant="labelMedium" weight="bold" color={item.color}>
                {item.percentage}%
              </AppText>
            </View>

            {/* Progress bar */}
            <View
              style={[
                styles.track,
                { backgroundColor: theme.colors.inputBackground },
              ]}
            >
              <View
                style={[
                  styles.fill,
                  {
                    width: `${item.percentage}%`,
                    backgroundColor: item.color,
                  },
                ]}
              />
            </View>
          </View>
        ))}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    width: "100%",
  },
  legend: {
    gap: 14,
  },
  legendItem: {
    gap: 6,
  },
  barRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  labelSection: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
  },
  dot: {
    width: 10,
    height: 10,
    borderRadius: 5,
  },
  label: {},
  track: {
    height: 8,
    borderRadius: 4,
    overflow: "hidden",
  },
  fill: {
    height: "100%",
    borderRadius: 4,
  },
});
