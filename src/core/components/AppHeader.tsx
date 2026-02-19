// ─────────────────────────────────────────────────────────────────
// AppHeader — screen header with back button and actions
// ─────────────────────────────────────────────────────────────────
import React from "react";
import { StyleSheet, TouchableOpacity, View, ViewStyle } from "react-native";
import { useTheme } from "../theme/ThemeProvider";
import AppText from "./AppText";
import type { AppTheme } from "../types";

interface AppHeaderProps {
  title: string;
  subtitle?: string;
  showBack?: boolean;
  onBack?: () => void;
  rightAction?: React.ReactNode;
  style?: ViewStyle;
}

export const AppHeader: React.FC<AppHeaderProps> = ({
  title,
  subtitle,
  showBack = false,
  onBack,
  rightAction,
  style,
}) => {
  const { theme } = useTheme();
  const styles = makeStyles(theme);

  return (
    <View style={[styles.container, style]}>
      <View style={styles.left}>
        {showBack ? (
          <TouchableOpacity
            onPress={onBack}
            style={styles.backButton}
            activeOpacity={0.7}
          >
            <AppText variant="titleLarge" color={theme.colors.primary}>
              ‹
            </AppText>
          </TouchableOpacity>
        ) : null}
      </View>

      <View style={styles.center}>
        <AppText
          variant="titleLarge"
          weight="bold"
          color={theme.colors.text}
          numberOfLines={1}
        >
          {title}
        </AppText>
        {subtitle ? (
          <AppText
            variant="labelSmall"
            color={theme.colors.textSecondary}
            numberOfLines={1}
          >
            {subtitle}
          </AppText>
        ) : null}
      </View>

      <View style={styles.right}>{rightAction ?? null}</View>
    </View>
  );
};

const makeStyles = (theme: AppTheme) =>
  StyleSheet.create({
    container: {
      flexDirection: "row",
      alignItems: "center",
      paddingHorizontal: theme.spacing.md,
      paddingVertical: theme.spacing.sm,
      backgroundColor: theme.colors.surface,
      borderBottomWidth: 1,
      borderBottomColor: theme.colors.borderLight,
      minHeight: 56,
    },
    left: {
      width: 48,
      alignItems: "flex-start",
    },
    center: {
      flex: 1,
      alignItems: "center",
    },
    right: {
      width: 48,
      alignItems: "flex-end",
    },
    backButton: {
      padding: theme.spacing.xs,
    },
  });

export default AppHeader;
