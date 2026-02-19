// ─────────────────────────────────────────────────────────────────
// TypingIndicator — animated "AI is typing" dots
// ─────────────────────────────────────────────────────────────────
import React, { useEffect, useRef } from "react";
import { Animated, StyleSheet, View } from "react-native";
import { useTheme } from "../../../core/theme/ThemeProvider";
import { AppText } from "../../../core/components";
import { useLanguage } from "../../../core/localization/LanguageProvider";
import { Strings } from "../../../core/constants/strings";

const DOT_COUNT = 3;
const DOT_SIZE = 8;

export const TypingIndicator: React.FC = () => {
  const { theme } = useTheme();
  const { t } = useLanguage();

  const dots = Array.from(
    { length: DOT_COUNT },
    () => useRef(new Animated.Value(0)).current,
  );

  useEffect(() => {
    const animations = dots.map((dot, i) =>
      Animated.loop(
        Animated.sequence([
          Animated.delay(i * 180),
          Animated.timing(dot, {
            toValue: -6,
            duration: 280,
            useNativeDriver: true,
          }),
          Animated.timing(dot, {
            toValue: 0,
            duration: 280,
            useNativeDriver: true,
          }),
          Animated.delay((DOT_COUNT - i) * 180),
        ]),
      ),
    );

    animations.forEach((a) => a.start());
    return () => animations.forEach((a) => a.stop());
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <View style={styles.container}>
      {/* AI avatar */}
      <View
        style={[
          styles.avatar,
          { backgroundColor: theme.colors.primary + "20" },
        ]}
      >
        <AppText variant="labelLarge">🤖</AppText>
      </View>

      <View
        style={[
          styles.bubble,
          {
            backgroundColor: theme.colors.surfaceElevated,
            borderColor: theme.colors.border,
          },
        ]}
      >
        {/* Dots */}
        <View style={styles.dotsRow}>
          {dots.map((dot, i) => (
            <Animated.View
              key={i}
              style={[
                styles.dot,
                { backgroundColor: theme.colors.primary },
                { transform: [{ translateY: dot }] },
              ]}
            />
          ))}
        </View>

        <AppText
          variant="labelSmall"
          color={theme.colors.textSecondary}
          style={styles.label}
        >
          {t(Strings.chatTyping)}...
        </AppText>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "flex-end",
    gap: 8,
    marginBottom: 12,
    paddingHorizontal: 16,
  },
  avatar: {
    width: 32,
    height: 32,
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
  },
  bubble: {
    borderRadius: 16,
    borderBottomLeftRadius: 4,
    paddingHorizontal: 16,
    paddingVertical: 12,
    borderWidth: 1,
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  dotsRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
    height: 16,
  },
  dot: {
    width: DOT_SIZE,
    height: DOT_SIZE,
    borderRadius: DOT_SIZE / 2,
    opacity: 0.8,
  },
  label: {
    fontStyle: "italic",
  },
});
