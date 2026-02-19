// ─────────────────────────────────────────────────────────────────
// AppButton — primary themed button component
// ─────────────────────────────────────────────────────────────────
import React from "react";
import {
  ActivityIndicator,
  StyleSheet,
  TextStyle,
  TouchableOpacity,
  ViewStyle,
} from "react-native";
import { useTheme } from "../theme/ThemeProvider";
import AppText from "./AppText";
import type { AppTheme } from "../types";

type ButtonVariant = "primary" | "secondary" | "outline" | "ghost" | "danger";
type ButtonSize = "sm" | "md" | "lg";

interface AppButtonProps {
  label: string;
  onPress: () => void;
  variant?: ButtonVariant;
  size?: ButtonSize;
  loading?: boolean;
  disabled?: boolean;
  fullWidth?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  style?: ViewStyle;
  textStyle?: TextStyle;
}

export const AppButton: React.FC<AppButtonProps> = ({
  label,
  onPress,
  variant = "primary",
  size = "md",
  loading = false,
  disabled = false,
  fullWidth = false,
  leftIcon,
  rightIcon,
  style,
  textStyle,
}) => {
  const { theme } = useTheme();
  const styles = makeStyles(theme);

  const isDisabled = disabled || loading;

  const containerStyle: ViewStyle = {
    ...styles.base,
    ...styles[variant],
    ...styles[`size_${size}`],
    ...(fullWidth ? styles.fullWidth : {}),
    ...(isDisabled ? styles.disabled : {}),
    ...(style ? style : {}),
  };

  const textColor = getTextColor(variant, theme);

  return (
    <TouchableOpacity
      activeOpacity={0.8}
      onPress={onPress}
      disabled={isDisabled}
      style={containerStyle}
    >
      {loading ? (
        <ActivityIndicator
          color={textColor}
          size={size === "sm" ? "small" : "small"}
        />
      ) : (
        <>
          {leftIcon}
          <AppText
            variant={size === "sm" ? "labelLarge" : "titleSmall"}
            weight="semibold"
            color={textColor}
            style={[styles.label, textStyle]}
          >
            {label}
          </AppText>
          {rightIcon}
        </>
      )}
    </TouchableOpacity>
  );
};

const getTextColor = (variant: ButtonVariant, theme: AppTheme): string => {
  switch (variant) {
    case "primary":
    case "danger":
      return theme.colors.textInverse;
    case "secondary":
      return theme.colors.primary;
    case "outline":
      return theme.colors.primary;
    case "ghost":
      return theme.colors.primary;
    default:
      return theme.colors.textInverse;
  }
};

const makeStyles = (theme: AppTheme) =>
  StyleSheet.create({
    base: {
      flexDirection: "row",
      alignItems: "center",
      justifyContent: "center",
      gap: theme.spacing.xs,
      borderRadius: theme.borderRadius.md,
    },
    // ── Variants ─────────────────────────────────────────────────
    primary: {
      backgroundColor: theme.colors.primary,
    },
    secondary: {
      backgroundColor: theme.colors.primaryLight + "20",
    },
    outline: {
      backgroundColor: "transparent",
      borderWidth: 1.5,
      borderColor: theme.colors.primary,
    },
    ghost: {
      backgroundColor: "transparent",
    },
    danger: {
      backgroundColor: theme.colors.error,
    },
    // ── Sizes ─────────────────────────────────────────────────────
    size_sm: {
      paddingHorizontal: theme.spacing.md,
      paddingVertical: theme.spacing.xs,
      minHeight: 36,
    },
    size_md: {
      paddingHorizontal: theme.spacing.lg,
      paddingVertical: theme.spacing.sm + 4,
      minHeight: 48,
    },
    size_lg: {
      paddingHorizontal: theme.spacing.xl,
      paddingVertical: theme.spacing.md,
      minHeight: 56,
    },
    fullWidth: {
      width: "100%",
    },
    disabled: {
      opacity: 0.5,
    },
    label: {
      letterSpacing: 0.2,
    },
  });

export default AppButton;
