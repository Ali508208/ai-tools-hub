// ─────────────────────────────────────────────────────────────────
// ProfileSettingRow — single row in the settings list
// ─────────────────────────────────────────────────────────────────
import React from "react";
import { StyleSheet, Switch, TouchableOpacity, View } from "react-native";
import { useTheme } from "../../../core/theme/ThemeProvider";
import { AppText } from "../../../core/components";

interface ProfileSettingRowProps {
  icon: string;
  label: string;
  value?: string;
  onPress?: () => void;
  showToggle?: boolean;
  toggleValue?: boolean;
  onToggle?: (val: boolean) => void;
  showArrow?: boolean;
  tintColor?: string;
  isDestructive?: boolean;
}

export const ProfileSettingRow: React.FC<ProfileSettingRowProps> = ({
  icon,
  label,
  value,
  onPress,
  showToggle = false,
  toggleValue = false,
  onToggle,
  showArrow = true,
  tintColor,
  isDestructive = false,
}) => {
  const { theme } = useTheme();

  const labelColor = isDestructive ? theme.colors.error : theme.colors.text;
  const iconBg = tintColor ? tintColor + "18" : theme.colors.inputBackground;

  return (
    <TouchableOpacity
      onPress={onPress}
      activeOpacity={onPress ? 0.7 : 1}
      disabled={!onPress && !showToggle}
      style={[styles.row, { borderBottomColor: theme.colors.divider }]}
    >
      {/* Icon */}
      <View style={[styles.iconBox, { backgroundColor: iconBg }]}>
        <AppText variant="titleMedium">{icon}</AppText>
      </View>

      {/* Label */}
      <AppText
        variant="bodyMedium"
        weight="medium"
        color={labelColor}
        style={styles.label}
      >
        {label}
      </AppText>

      {/* Right side */}
      <View style={styles.right}>
        {value ? (
          <AppText variant="bodySmall" color={theme.colors.textSecondary}>
            {value}
          </AppText>
        ) : null}

        {showToggle ? (
          <Switch
            value={toggleValue}
            onValueChange={onToggle}
            trackColor={{
              false: theme.colors.border,
              true: theme.colors.primary + "80",
            }}
            thumbColor={
              toggleValue ? theme.colors.primary : theme.colors.textDisabled
            }
          />
        ) : showArrow ? (
          <AppText variant="titleLarge" color={theme.colors.textDisabled}>
            ›
          </AppText>
        ) : null}
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  row: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    paddingVertical: 13,
    borderBottomWidth: 1,
  },
  iconBox: {
    width: 38,
    height: 38,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
    flexShrink: 0,
  },
  label: {
    flex: 1,
  },
  right: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
});
