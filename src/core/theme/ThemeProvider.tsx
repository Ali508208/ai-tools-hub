// ─────────────────────────────────────────────────────────────────
// ThemeProvider — wraps the app and provides theme via Context API
// ─────────────────────────────────────────────────────────────────
import React, {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
} from "react";
import { useColorScheme } from "react-native";
import type { AppTheme, ThemeMode } from "../types";
import { lightTheme } from "./lightTheme";
import { darkTheme } from "./darkTheme";

interface ThemeContextValue {
  theme: AppTheme;
  themeMode: ThemeMode;
  toggleTheme: () => void;
  setTheme: (mode: ThemeMode) => void;
  isDark: boolean;
}

const ThemeContext = createContext<ThemeContextValue | undefined>(undefined);

export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const systemColorScheme = useColorScheme();

  // Default to system preference, fallback to light
  const [themeMode, setThemeMode] = useState<ThemeMode>(
    systemColorScheme === "dark" ? "dark" : "light",
  );

  const theme = useMemo(
    () => (themeMode === "dark" ? darkTheme : lightTheme),
    [themeMode],
  );

  const toggleTheme = useCallback(() => {
    setThemeMode((prev) => (prev === "light" ? "dark" : "light"));
  }, []);

  const setTheme = useCallback((mode: ThemeMode) => {
    setThemeMode(mode);
  }, []);

  const value = useMemo<ThemeContextValue>(
    () => ({
      theme,
      themeMode,
      toggleTheme,
      setTheme,
      isDark: themeMode === "dark",
    }),
    [theme, themeMode, toggleTheme, setTheme],
  );

  return (
    <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
  );
};

/**
 * useTheme — access the current theme anywhere in the app
 * @example const { theme, isDark, toggleTheme } = useTheme();
 */
export const useTheme = (): ThemeContextValue => {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error("useTheme must be used within a ThemeProvider");
  }
  return context;
};

export default ThemeProvider;
