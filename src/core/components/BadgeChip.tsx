// ─────────────────────────────────────────────────────────────────
// BadgeChip — small label chip (e.g. "Pro", "New")
// ─────────────────────────────────────────────────────────────────
import React from "react";
import { StyleSheet, View, ViewStyle } from "react-native";
import { useTheme } from "../theme/ThemeProvider";
import AppText from "./AppText";

interface BadgeChipProps {
  label: string;
  color?: string;
  backgroundColor?: string;
  style?: ViewStyle;
}

export const BadgeChip: React.FC<BadgeChipProps> = ({
  label,
  color,
  backgroundColor,
  style,
}) => {
  const { theme } = useTheme();

  return (
    <View
      style={[
        styles.chip,
        {
          backgroundColor: backgroundColor ?? theme.colors.primary + "20",
          borderColor: (color ?? theme.colors.primary) + "40",
        },
        style,
      ]}
    >
      <AppText
        variant="labelSmall"
        weight="bold"
        color={color ?? theme.colors.primary}
      >
        {label}
      </AppText>
    </View>
  );
};

const styles = StyleSheet.create({
  chip: {
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 999,
    borderWidth: 1,
    alignSelf: "flex-start",
  },
});

export default BadgeChip;
