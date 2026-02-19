// ─────────────────────────────────────────────────────────────────
// AppModal — themed bottom-sheet style confirmation modal
// ─────────────────────────────────────────────────────────────────
import React from "react";
import {
  Modal,
  StyleSheet,
  TouchableOpacity,
  TouchableWithoutFeedback,
  View,
} from "react-native";
import { useTheme } from "../theme/ThemeProvider";
import AppButton from "./AppButton";
import AppText from "./AppText";
import type { AppTheme } from "../types";

interface AppModalProps {
  visible: boolean;
  title: string;
  message: string;
  confirmLabel: string;
  cancelLabel?: string;
  onConfirm: () => void;
  onCancel: () => void;
  destructive?: boolean;
}

export const AppModal: React.FC<AppModalProps> = ({
  visible,
  title,
  message,
  confirmLabel,
  cancelLabel = "Cancel",
  onConfirm,
  onCancel,
  destructive = false,
}) => {
  const { theme } = useTheme();
  const styles = makeStyles(theme);

  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      statusBarTranslucent
    >
      <TouchableWithoutFeedback onPress={onCancel}>
        <View style={styles.overlay}>
          <TouchableWithoutFeedback>
            <View style={styles.sheet}>
              {/* Handle bar */}
              <View style={styles.handle} />

              <AppText
                variant="headlineSmall"
                weight="bold"
                align="center"
                style={styles.title}
              >
                {title}
              </AppText>

              <AppText
                variant="bodyMedium"
                color={theme.colors.textSecondary}
                align="center"
                style={styles.message}
              >
                {message}
              </AppText>

              <View style={styles.actions}>
                <TouchableOpacity
                  onPress={onCancel}
                  style={[
                    styles.cancelButton,
                    { borderColor: theme.colors.border },
                  ]}
                  activeOpacity={0.8}
                >
                  <AppText
                    variant="titleSmall"
                    weight="medium"
                    color={theme.colors.textSecondary}
                  >
                    {cancelLabel}
                  </AppText>
                </TouchableOpacity>

                <AppButton
                  label={confirmLabel}
                  onPress={onConfirm}
                  variant={destructive ? "danger" : "primary"}
                  style={styles.confirmButton}
                />
              </View>
            </View>
          </TouchableWithoutFeedback>
        </View>
      </TouchableWithoutFeedback>
    </Modal>
  );
};

const makeStyles = (theme: AppTheme) =>
  StyleSheet.create({
    overlay: {
      flex: 1,
      backgroundColor: theme.colors.overlay,
      justifyContent: "flex-end",
    },
    sheet: {
      backgroundColor: theme.colors.surface,
      borderTopLeftRadius: theme.borderRadius.xl,
      borderTopRightRadius: theme.borderRadius.xl,
      padding: theme.spacing.lg,
      paddingBottom: theme.spacing.xl,
      gap: theme.spacing.md,
    },
    handle: {
      width: 40,
      height: 4,
      backgroundColor: theme.colors.border,
      borderRadius: theme.borderRadius.full,
      alignSelf: "center",
      marginBottom: theme.spacing.sm,
    },
    title: {
      marginBottom: theme.spacing.xs,
    },
    message: {
      marginBottom: theme.spacing.md,
    },
    actions: {
      flexDirection: "row",
      gap: theme.spacing.sm,
    },
    cancelButton: {
      flex: 1,
      height: 48,
      alignItems: "center",
      justifyContent: "center",
      borderRadius: theme.borderRadius.md,
      borderWidth: 1.5,
    },
    confirmButton: {
      flex: 1,
    },
  });

export default AppModal;
