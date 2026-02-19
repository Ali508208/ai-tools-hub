// ─────────────────────────────────────────────────────────────────
// AppCard — themed card surface with optional shadow
// ─────────────────────────────────────────────────────────────────
import React from "react";
import { StyleSheet, View, ViewStyle } from "react-native";
import { useTheme } from "../theme/ThemeProvider";
import type { AppTheme } from "../types";

type ShadowLevel = "none" | "sm" | "md" | "lg" | "xl";

interface AppCardProps {
  children: React.ReactNode;
  style?: ViewStyle | ViewStyle[];
  padding?: number | "none";
  shadow?: ShadowLevel;
  borderRadius?: number;
  backgroundColor?: string;
}

export const AppCard: React.FC<AppCardProps> = ({
  children,
  style,
  padding,
  shadow = "md",
  borderRadius,
  backgroundColor,
}) => {
  const { theme } = useTheme();
  const styles = makeStyles(theme);

  const shadowStyle =
    shadow === "none" ? {} : (theme.shadows[shadow] as ViewStyle);

  return (
    <View
      style={[
        styles.card,
        shadowStyle,
        padding !== undefined
          ? { padding: padding === "none" ? 0 : padding }
          : {},
        borderRadius !== undefined ? { borderRadius } : {},
        backgroundColor ? { backgroundColor } : {},
        style,
      ]}
    >
      {children}
    </View>
  );
};

const makeStyles = (theme: AppTheme) =>
  StyleSheet.create({
    card: {
      backgroundColor: theme.colors.cardBackground,
      borderRadius: theme.borderRadius.lg,
      padding: theme.spacing.md,
      borderWidth: 1,
      borderColor: theme.colors.border,
    },
  });

export default AppCard;
