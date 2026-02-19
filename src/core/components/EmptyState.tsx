// ─────────────────────────────────────────────────────────────────
// EmptyState — shown when a list or content area has no data
// ─────────────────────────────────────────────────────────────────
import React from "react";
import { StyleSheet, View, ViewStyle } from "react-native";
import { useTheme } from "../theme/ThemeProvider";
import AppText from "./AppText";
import AppButton from "./AppButton";

interface EmptyStateProps {
  title: string;
  subtitle?: string;
  icon?: React.ReactNode;
  actionLabel?: string;
  onAction?: () => void;
  style?: ViewStyle;
}

export const EmptyState: React.FC<EmptyStateProps> = ({
  title,
  subtitle,
  icon,
  actionLabel,
  onAction,
  style,
}) => {
  const { theme } = useTheme();

  return (
    <View style={[styles.container, style]}>
      {icon ? <View style={styles.icon}>{icon}</View> : null}

      <AppText
        variant="headlineSmall"
        weight="semibold"
        align="center"
        color={theme.colors.text}
      >
        {title}
      </AppText>

      {subtitle ? (
        <AppText
          variant="bodyMedium"
          color={theme.colors.textSecondary}
          align="center"
          style={styles.subtitle}
        >
          {subtitle}
        </AppText>
      ) : null}

      {actionLabel && onAction ? (
        <AppButton
          label={actionLabel}
          onPress={onAction}
          variant="outline"
          size="sm"
          style={styles.action}
        />
      ) : null}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: 32,
    gap: 12,
  },
  icon: {
    marginBottom: 8,
    opacity: 0.5,
  },
  subtitle: {
    maxWidth: 260,
  },
  action: {
    marginTop: 8,
  },
});

export default EmptyState;
