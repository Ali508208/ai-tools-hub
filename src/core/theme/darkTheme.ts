import { Palette } from "./colors";
import type { AppTheme } from "../types";

export const darkTheme: AppTheme = {
  mode: "dark",

  colors: {
    primary: Palette.purple400,
    primaryLight: Palette.purple300,
    primaryDark: Palette.purple600,
    secondary: Palette.blue400,
    accent: Palette.purple400,

    background: Palette.dark300,
    surface: Palette.dark100,
    surfaceElevated: Palette.dark50,
    cardBackground: Palette.dark100,

    border: Palette.gray800,
    borderLight: Palette.gray850,
    divider: Palette.gray800,

    text: Palette.gray50,
    textSecondary: Palette.gray400,
    textDisabled: Palette.gray600,
    textInverse: Palette.gray900,

    tabBar: Palette.dark100,
    statusBar: Palette.dark300,
    inputBackground: Palette.dark50,
    placeholder: Palette.gray600,
    overlay: Palette.overlayDark,

    success: Palette.green500,
    warning: Palette.amber500,
    error: Palette.red500,
    info: Palette.blue400,

    skeleton: Palette.dark50,
    skeletonHighlight: Palette.gray800,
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
      shadowOpacity: 0.2,
      shadowRadius: 3,
      elevation: 2,
    },
    md: {
      shadowColor: "#000",
      shadowOffset: { width: 0, height: 2 },
      shadowOpacity: 0.3,
      shadowRadius: 8,
      elevation: 4,
    },
    lg: {
      shadowColor: "#000",
      shadowOffset: { width: 0, height: 4 },
      shadowOpacity: 0.4,
      shadowRadius: 16,
      elevation: 8,
    },
    xl: {
      shadowColor: "#000",
      shadowOffset: { width: 0, height: 8 },
      shadowOpacity: 0.5,
      shadowRadius: 24,
      elevation: 12,
    },
  },
};
