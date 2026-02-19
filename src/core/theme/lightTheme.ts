import { Palette } from "./colors";
import type { AppTheme } from "../types";

export const lightTheme: AppTheme = {
  mode: "light",

  colors: {
    primary: Palette.purple600,
    primaryLight: Palette.purple400,
    primaryDark: Palette.purple700,
    secondary: Palette.blue600,
    accent: Palette.purple500,

    background: Palette.gray50,
    surface: Palette.white,
    surfaceElevated: Palette.white,
    cardBackground: Palette.white,

    border: Palette.gray200,
    borderLight: Palette.gray150,
    divider: Palette.gray100,

    text: Palette.gray900,
    textSecondary: Palette.gray500,
    textDisabled: Palette.gray300,
    textInverse: Palette.white,

    tabBar: Palette.white,
    statusBar: Palette.white,
    inputBackground: Palette.gray100,
    placeholder: Palette.gray400,
    overlay: Palette.overlayLight,

    success: Palette.green600,
    warning: Palette.amber600,
    error: Palette.red600,
    info: Palette.blue600,

    skeleton: Palette.gray200,
    skeletonHighlight: Palette.gray100,
  },

  spacing: {
    xs: 4,
    sm: 8,
    md: 16,
    lg: 24,
    xl: 32,
    xxl: 48,
    xxxl: 64,
  },

  borderRadius: {
    xs: 4,
    sm: 8,
    md: 12,
    lg: 16,
    xl: 24,
    full: 9999,
  },

  typography: {
    displayLarge: 40,
    displayMedium: 32,
    displaySmall: 28,
    headlineLarge: 24,
    headlineMedium: 20,
    headlineSmall: 18,
    titleLarge: 16,
    titleMedium: 15,
    titleSmall: 14,
    bodyLarge: 16,
    bodyMedium: 14,
    bodySmall: 12,
    labelLarge: 14,
    labelMedium: 12,
    labelSmall: 11,
  },

  shadows: {
    sm: {
      shadowColor: "#000",
      shadowOffset: { width: 0, height: 1 },
      shadowOpacity: 0.05,
      shadowRadius: 3,
      elevation: 2,
    },
    md: {
      shadowColor: "#000",
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.08,
      shadowRadius: 8,
      elevation: 4,
    },
    lg: {
      shadowColor: "#000",
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.1,
      shadowRadius: 16,
      elevation: 8,
    },
    xl: {
      shadowColor: "#7C3AED",
      shadowOffset: { width: 0, height: 8 },
      shadowOpacity: 0.15,
      shadowRadius: 24,
      elevation: 12,
    },
  },
};
