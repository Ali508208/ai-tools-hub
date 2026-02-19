// ─────────────────────────────────────────────────────────────────
// Core Application Types
// ─────────────────────────────────────────────────────────────────

// ── AI Tool definitions ──────────────────────────────────────────
export type AIToolId =
  | "chat"
  | "image_generator"
  | "summarizer"
  | "voice_assistant";

export interface AITool {
  id: AIToolId;
  titleKey: string;
  descriptionKey: string;
  icon: string;
  color: string;
  gradient: [string, string];
  route: string;
}

// ── Chat types ───────────────────────────────────────────────────
export type MessageRole = "user" | "assistant";

export interface ChatMessage {
  id: string;
  role: MessageRole;
  content: string;
  timestamp: Date;
}

// ── Usage / Analytics types ──────────────────────────────────────
export interface UsageStat {
  label: string;
  value: number;
  unit: string;
  change: number; // % change
}

export interface WeeklyUsage {
  day: string;
  count: number;
}

export interface ToolUsageStat {
  toolId: AIToolId;
  label: string;
  percentage: number;
  color: string;
}

// ── Activity types ───────────────────────────────────────────────
export type ActivityType = "chat" | "image" | "summary" | "voice";

export interface ActivityItem {
  id: string;
  type: ActivityType;
  title: string;
  subtitle: string;
  timestamp: string;
  icon: string;
}

// ── User / Profile types ─────────────────────────────────────────
export interface UserProfile {
  id: string;
  name: string;
  email: string;
  avatarUrl: string;
  plan: SubscriptionPlan;
  joinedDate: string;
}

export type SubscriptionPlan = "free" | "pro" | "enterprise";

// ── Theme types ──────────────────────────────────────────────────
export type ThemeMode = "light" | "dark";

export interface AppTheme {
  mode: ThemeMode;
  colors: ThemeColors;
  spacing: ThemeSpacing;
  borderRadius: ThemeBorderRadius;
  typography: ThemeTypography;
  shadows: ThemeShadows;
}

export interface ThemeColors {
  primary: string;
  primaryLight: string;
  primaryDark: string;
  secondary: string;
  accent: string;
  background: string;
  surface: string;
  surfaceElevated: string;
  border: string;
  borderLight: string;
  text: string;
  textSecondary: string;
  textDisabled: string;
  textInverse: string;
  success: string;
  warning: string;
  error: string;
  info: string;
  cardBackground: string;
  tabBar: string;
  statusBar: string;
  inputBackground: string;
  placeholder: string;
  divider: string;
  overlay: string;
  skeleton: string;
  skeletonHighlight: string;
}

export interface ThemeSpacing {
  xs: number;
  sm: number;
  md: number;
  lg: number;
  xl: number;
  xxl: number;
  xxxl: number;
}

export interface ThemeBorderRadius {
  xs: number;
  sm: number;
  md: number;
  lg: number;
  xl: number;
  full: number;
}

export interface ThemeTypography {
  displayLarge: number;
  displayMedium: number;
  displaySmall: number;
  headlineLarge: number;
  headlineMedium: number;
  headlineSmall: number;
  titleLarge: number;
  titleMedium: number;
  titleSmall: number;
  bodyLarge: number;
  bodyMedium: number;
  bodySmall: number;
  labelLarge: number;
  labelMedium: number;
  labelSmall: number;
}

export interface ThemeShadows {
  sm: object;
  md: object;
  lg: object;
  xl: object;
}

// ── Language types ───────────────────────────────────────────────
export type LanguageCode = "en" | "es";

export interface Translation {
  [key: string]: string | Translation;
}

// ── Navigation types ─────────────────────────────────────────────
export type RootStackParamList = {
  MainTabs: undefined;
  Chat: undefined;
  ImageGenerator: undefined;
  Summarizer: undefined;
  VoiceAssistant: undefined;
};

export type MainTabParamList = {
  Dashboard: undefined;
  Analytics: undefined;
  Profile: undefined;
};
