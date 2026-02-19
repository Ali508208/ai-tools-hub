// ─────────────────────────────────────────────────────────────────
// AppInput — themed text input component
// ─────────────────────────────────────────────────────────────────
import React, { useState } from "react";
import {
  StyleSheet,
  TextInput,
  TextInputProps,
  TextStyle,
  View,
  ViewStyle,
} from "react-native";
import { useTheme } from "../theme/ThemeProvider";
import AppText from "./AppText";
import type { AppTheme } from "../types";

interface AppInputProps extends TextInputProps {
  label?: string;
  error?: string;
  containerStyle?: ViewStyle;
  inputStyle?: TextStyle;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
}

export const AppInput: React.FC<AppInputProps> = ({
  label,
  error,
  containerStyle,
  inputStyle,
  leftIcon,
  rightIcon,
  ...textInputProps
}) => {
  const { theme } = useTheme();
  const styles = makeStyles(theme);
  const [isFocused, setIsFocused] = useState(false);

  return (
    <View style={[styles.wrapper, containerStyle]}>
      {label ? (
        <AppText
          variant="labelLarge"
          weight="medium"
          color={theme.colors.textSecondary}
          style={styles.label}
        >
          {label}
        </AppText>
      ) : null}

      <View
        style={[
          styles.inputContainer,
          isFocused && styles.focused,
          error ? styles.error : null,
        ]}
      >
        {leftIcon ? <View style={styles.iconLeft}>{leftIcon}</View> : null}

        <TextInput
          {...textInputProps}
          style={[
            styles.input,
            leftIcon ? styles.inputWithLeftIcon : null,
            rightIcon ? styles.inputWithRightIcon : null,
            inputStyle,
          ]}
          placeholderTextColor={theme.colors.placeholder}
          onFocus={(e) => {
            setIsFocused(true);
            textInputProps.onFocus?.(e);
          }}
          onBlur={(e) => {
            setIsFocused(false);
            textInputProps.onBlur?.(e);
          }}
        />

        {rightIcon ? <View style={styles.iconRight}>{rightIcon}</View> : null}
      </View>

      {error ? (
        <AppText
          variant="labelSmall"
          color={theme.colors.error}
          style={styles.errorText}
        >
          {error}
        </AppText>
      ) : null}
    </View>
  );
};

const makeStyles = (theme: AppTheme) =>
  StyleSheet.create({
    wrapper: {
      width: "100%",
    },
    label: {
      marginBottom: theme.spacing.xs,
    },
    inputContainer: {
      flexDirection: "row",
      alignItems: "center",
      backgroundColor: theme.colors.inputBackground,
      borderRadius: theme.borderRadius.md,
      borderWidth: 1.5,
      borderColor: theme.colors.border,
      minHeight: 48,
    },
    focused: {
      borderColor: theme.colors.primary,
      backgroundColor: theme.colors.surface,
    },
    error: {
      borderColor: theme.colors.error,
    },
    input: {
      flex: 1,
      paddingHorizontal: theme.spacing.md,
      paddingVertical: theme.spacing.sm,
      color: theme.colors.text,
      fontSize: theme.typography.bodyMedium,
      fontWeight: "400",
    },
    inputWithLeftIcon: {
      paddingLeft: theme.spacing.xs,
    },
    inputWithRightIcon: {
      paddingRight: theme.spacing.xs,
    },
    iconLeft: {
      paddingLeft: theme.spacing.md,
    },
    iconRight: {
      paddingRight: theme.spacing.md,
    },
    errorText: {
      marginTop: theme.spacing.xs,
    },
  });

export default AppInput;
