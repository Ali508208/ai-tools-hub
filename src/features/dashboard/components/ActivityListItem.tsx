// ─────────────────────────────────────────────────────────────────
// ActivityListItem — single row in the recent activity feed
// ─────────────────────────────────────────────────────────────────
import React from "react";
import { StyleSheet, View } from "react-native";
import { useTheme } from "../../../core/theme/ThemeProvider";
import { AppText } from "../../../core/components";
import type { ActivityItem } from "../../../core/types";

interface ActivityListItemProps {
  item: ActivityItem;
}

const activityEmoji: Record<string, string> = {
  chat: "💬",
  image: "🎨",
  summary: "📝",
  voice: "🎙️",
};

const activityColor: Record<string, string> = {
  chat: "#7C3AED",
  image: "#2563EB",
  summary: "#059669",
  voice: "#D97706",
};

export const ActivityListItem: React.FC<ActivityListItemProps> = ({ item }) => {
  const { theme } = useTheme();
  const color = activityColor[item.type] ?? theme.colors.primary;
  const emoji = activityEmoji[item.type] ?? "🤖";

  return (
    <View style={styles.row}>
      {/* Icon */}
      <View style={[styles.iconContainer, { backgroundColor: color + "15" }]}>
        <AppText variant="titleMedium">{emoji}</AppText>
      </View>

      {/* Content */}
      <View style={styles.content}>
        <AppText
          variant="bodySmall"
          weight="semibold"
          color={theme.colors.text}
          numberOfLines={1}
        >
          {item.title}
        </AppText>
        <AppText
          variant="labelSmall"
          color={theme.colors.textSecondary}
          numberOfLines={1}
        >
          {item.subtitle}
        </AppText>
      </View>

      {/* Timestamp */}
      <AppText variant="labelSmall" color={theme.colors.textDisabled}>
        {item.timestamp}
      </AppText>
    </View>
  );
};

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    paddingVertical: 10,
  },
  iconContainer: {
    width: 40,
    height: 40,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
    flexShrink: 0,
  },
  content: {
    flex: 1,
    gap: 1,
  },
});
