// ─────────────────────────────────────────────────────────────────
// AIToolCard — card for each AI tool on the dashboard grid
// ─────────────────────────────────────────────────────────────────
import React, { useRef } from "react";
import { Animated, StyleSheet, TouchableOpacity, View } from "react-native";
import { useTheme } from "../../../core/theme/ThemeProvider";
import { useLanguage } from "../../../core/localization/LanguageProvider";
import { AppText, BadgeChip } from "../../../core/components";
import type { AITool } from "../../../core/types";

interface AIToolCardProps {
  tool: AITool;
  onPress: (tool: AITool) => void;
  isNew?: boolean;
}

export const AIToolCard: React.FC<AIToolCardProps> = ({
  tool,
  onPress,
  isNew = false,
}) => {
  const { theme } = useTheme();
  const { t } = useLanguage();
  const scaleAnim = useRef(new Animated.Value(1)).current;

  const handlePressIn = () => {
    Animated.spring(scaleAnim, {
      toValue: 0.95,
      useNativeDriver: true,
      speed: 50,
    }).start();
  };

  const handlePressOut = () => {
    Animated.spring(scaleAnim, {
      toValue: 1,
      useNativeDriver: true,
      speed: 50,
    }).start();
  };

  return (
    <Animated.View
      style={[styles.wrapper, { transform: [{ scale: scaleAnim }] }]}
    >
      <TouchableOpacity
        activeOpacity={1}
        onPress={() => onPress(tool)}
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
        style={[
          styles.card,
          {
            backgroundColor: theme.colors.cardBackground,
            borderColor: theme.colors.border,
            ...(theme.shadows.md as object),
          },
        ]}
      >
        {/* Color accent bar */}
        <View style={[styles.accentBar, { backgroundColor: tool.color }]} />

        {/* Icon circle */}
        <View
          style={[styles.iconCircle, { backgroundColor: tool.color + "18" }]}
        >
          <AppText variant="headlineMedium">{getToolEmoji(tool.id)}</AppText>
        </View>

        {/* Title + description */}
        <View style={styles.textBlock}>
          <View style={styles.titleRow}>
            <AppText
              variant="titleSmall"
              weight="semibold"
              color={theme.colors.text}
              numberOfLines={1}
              style={styles.title}
            >
              {t(tool.titleKey)}
            </AppText>
            {isNew ? (
              <BadgeChip
                label="New"
                color={tool.color}
                backgroundColor={tool.color + "15"}
              />
            ) : null}
          </View>
          <AppText
            variant="labelSmall"
            color={theme.colors.textSecondary}
            numberOfLines={2}
          >
            {t(tool.descriptionKey)}
          </AppText>
        </View>

        {/* Arrow indicator */}
        <AppText variant="titleLarge" color={theme.colors.textDisabled}>
          ›
        </AppText>
      </TouchableOpacity>
    </Animated.View>
  );
};

const getToolEmoji = (id: string): string => {
  const map: Record<string, string> = {
    chat: "💬",
    image_generator: "🎨",
    summarizer: "📝",
    voice_assistant: "🎙️",
  };
  return map[id] ?? "🤖";
};

const styles = StyleSheet.create({
  wrapper: {
    flex: 1,
    minWidth: "45%",
  },
  card: {
    borderRadius: 16,
    borderWidth: 1,
    padding: 14,
    gap: 10,
    overflow: "hidden",
    flexDirection: "row",
    alignItems: "center",
  },
  accentBar: {
    position: "absolute",
    left: 0,
    top: 0,
    bottom: 0,
    width: 4,
    borderTopLeftRadius: 16,
    borderBottomLeftRadius: 16,
  },
  iconCircle: {
    width: 44,
    height: 44,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
    flexShrink: 0,
  },
  textBlock: {
    flex: 1,
    gap: 2,
  },
  titleRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 6,
  },
  title: {
    flexShrink: 1,
  },
});
