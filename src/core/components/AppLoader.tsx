// ─────────────────────────────────────────────────────────────────
// AppLoader — full-screen or inline loading indicator
// ─────────────────────────────────────────────────────────────────
import React from "react";
import { ActivityIndicator, StyleSheet, View, ViewStyle } from "react-native";
import { useTheme } from "../theme/ThemeProvider";
import AppText from "./AppText";

interface AppLoaderProps {
  fullScreen?: boolean;
  message?: string;
  size?: "small" | "large";
  style?: ViewStyle;
}

export const AppLoader: React.FC<AppLoaderProps> = ({
  fullScreen = false,
  message,
  size = "large",
  style,
}) => {
  const { theme } = useTheme();

  if (fullScreen) {
    return (
      <View
        style={[
          styles.fullScreen,
          { backgroundColor: theme.colors.background },
          style,
        ]}
      >
        <ActivityIndicator size={size} color={theme.colors.primary} />
        {message ? (
          <AppText
            variant="bodyMedium"
            color={theme.colors.textSecondary}
            style={styles.message}
          >
            {message}
          </AppText>
        ) : null}
      </View>
    );
  }

  return (
    <View style={[styles.inline, style]}>
      <ActivityIndicator size={size} color={theme.colors.primary} />
      {message ? (
        <AppText
          variant="bodySmall"
          color={theme.colors.textSecondary}
          style={styles.message}
        >
          {message}
        </AppText>
      ) : null}
    </View>
  );
};

const styles = StyleSheet.create({
  fullScreen: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    gap: 16,
  },
  inline: {
    alignItems: "center",
    justifyContent: "center",
    padding: 16,
    gap: 8,
  },
  message: {
    marginTop: 8,
    textAlign: "center",
  },
});

export default AppLoader;
