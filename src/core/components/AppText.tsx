// ─────────────────────────────────────────────────────────────────
// AppText — themed typography component
// ─────────────────────────────────────────────────────────────────
import React from "react";
import { Text, TextStyle, StyleSheet } from "react-native";
import { useTheme } from "../theme/ThemeProvider";
import type { AppTheme } from "../types";

type TextVariant =
  | "displayLarge"
  | "displayMedium"
  | "displaySmall"
  | "headlineLarge"
  | "headlineMedium"
  | "headlineSmall"
  | "titleLarge"
  | "titleMedium"
  | "titleSmall"
  | "bodyLarge"
  | "bodyMedium"
  | "bodySmall"
  | "labelLarge"
  | "labelMedium"
  | "labelSmall";

type TextWeight = "regular" | "medium" | "semibold" | "bold";

const fontWeights: Record<TextWeight, TextStyle["fontWeight"]> = {
  regular: "400",
  medium: "500",
  semibold: "600",
  bold: "700",
};

interface AppTextProps {
  variant?: TextVariant;
  weight?: TextWeight;
  color?: string;
  align?: TextStyle["textAlign"];
  numberOfLines?: number;
  style?: TextStyle | TextStyle[];
  children: React.ReactNode;
}

export const AppText: React.FC<AppTextProps> = ({
  variant = "bodyMedium",
  weight = "regular",
  color,
  align,
  numberOfLines,
  style,
  children,
}) => {
  const { theme } = useTheme();
  const styles = makeStyles(theme);

  return (
    <Text
      numberOfLines={numberOfLines}
      style={[
        styles.base,
        { fontSize: theme.typography[variant] },
        { fontWeight: fontWeights[weight] },
        { color: color ?? theme.colors.text },
        align ? { textAlign: align } : undefined,
        style,
      ]}
    >
      {children}
    </Text>
  );
};

const makeStyles = (_theme: AppTheme) =>
  StyleSheet.create({
    base: {
      includeFontPadding: false,
      textAlignVertical: "center",
    },
  });

export default AppText;
