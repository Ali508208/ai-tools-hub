// ─────────────────────────────────────────────────────────────────
// AppToast — lightweight toast notification manager
// Usage: AppToast.show('Message here', 'success')
// ─────────────────────────────────────────────────────────────────
import { Alert } from "react-native";

export type ToastType = "success" | "error" | "info" | "warning";

interface ToastOptions {
  duration?: number;
}

// In a real app, this would use a library like react-native-toast-message
// or a custom animated overlay. For this demo we use Alert as fallback
// but export a proper API surface for easy upgrade.
const show = (
  message: string,
  type: ToastType = "info",
  _options?: ToastOptions,
): void => {
  const prefixes: Record<ToastType, string> = {
    success: "✅ ",
    error: "❌ ",
    info: "ℹ️ ",
    warning: "⚠️ ",
  };
  // NOTE: Replace this Alert.alert with a proper toast library
  // (e.g. react-native-toast-message) for production.
  Alert.alert("", `${prefixes[type]}${message}`);
};

const success = (message: string, options?: ToastOptions): void =>
  show(message, "success", options);

const error = (message: string, options?: ToastOptions): void =>
  show(message, "error", options);

const info = (message: string, options?: ToastOptions): void =>
  show(message, "info", options);

const warning = (message: string, options?: ToastOptions): void =>
  show(message, "warning", options);

export const AppToast = { show, success, error, info, warning };
