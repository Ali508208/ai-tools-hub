// ─────────────────────────────────────────────────────────────────
// Application String Keys — NO hardcoded strings in components
// All display text must use these keys via useTranslation()
// ─────────────────────────────────────────────────────────────────

export const Strings = {
  // ── App General ────────────────────────────────────────────────
  appName: "appName",
  appTagline: "appTagline",

  // ── Dashboard ──────────────────────────────────────────────────
  dashboardGreetingMorning: "dashboardGreetingMorning",
  dashboardGreetingAfternoon: "dashboardGreetingAfternoon",
  dashboardGreetingEvening: "dashboardGreetingEvening",
  dashboardSubtitle: "dashboardSubtitle",
  dashboardAiTools: "dashboardAiTools",
  dashboardUsageStats: "dashboardUsageStats",
  dashboardRecentActivity: "dashboardRecentActivity",
  dashboardViewAll: "dashboardViewAll",
  dashboardTodayStats: "dashboardTodayStats",

  // ── AI Tools ───────────────────────────────────────────────────
  toolChat: "toolChat",
  toolChatDesc: "toolChatDesc",
  toolImage: "toolImage",
  toolImageDesc: "toolImageDesc",
  toolSummarizer: "toolSummarizer",
  toolSummarizerDesc: "toolSummarizerDesc",
  toolVoice: "toolVoice",
  toolVoiceDesc: "toolVoiceDesc",

  // ── Chat Screen ────────────────────────────────────────────────
  chatTitle: "chatTitle",
  chatPlaceholder: "chatPlaceholder",
  chatClear: "chatClear",
  chatTyping: "chatTyping",
  chatSend: "chatSend",
  chatEmptyTitle: "chatEmptyTitle",
  chatEmptySubtitle: "chatEmptySubtitle",
  chatClearConfirm: "chatClearConfirm",
  chatClearMessage: "chatClearMessage",
  chatClearYes: "chatClearYes",
  chatClearNo: "chatClearNo",

  // ── Image Generator ────────────────────────────────────────────
  imageTitle: "imageTitle",
  imagePromptLabel: "imagePromptLabel",
  imagePromptPlaceholder: "imagePromptPlaceholder",
  imageGenerate: "imageGenerate",
  imageGenerating: "imageGenerating",
  imageSave: "imageSave",
  imageSaved: "imageSaved",
  imageShare: "imageShare",
  imageNoResult: "imageNoResult",
  imageHint: "imageHint",

  // ── Summarizer ─────────────────────────────────────────────────
  summarizerTitle: "summarizerTitle",
  summarizerInputLabel: "summarizerInputLabel",
  summarizerInputPlaceholder: "summarizerInputPlaceholder",
  summarizerButton: "summarizerButton",
  summarizerSummarizing: "summarizerSummarizing",
  summarizerOutputLabel: "summarizerOutputLabel",
  summarizerCopy: "summarizerCopy",
  summarizerCopied: "summarizerCopied",
  summarizerClear: "summarizerClear",
  summarizerCharacters: "summarizerCharacters",
  summarizerWords: "summarizerWords",
  summarizerSampleText: "summarizerSampleText",
  summarizerEmpty: "summarizerEmpty",

  // ── Voice Assistant ────────────────────────────────────────────
  voiceTitle: "voiceTitle",
  voiceTapToStart: "voiceTapToStart",
  voiceListening: "voiceListening",
  voiceProcessing: "voiceProcessing",
  voiceResult: "voiceResult",
  voiceYouSaid: "voiceYouSaid",
  voiceAiResponse: "voiceAiResponse",
  voiceClear: "voiceClear",
  voiceHint: "voiceHint",

  // ── Analytics ──────────────────────────────────────────────────
  analyticsTitle: "analyticsTitle",
  analyticsWeeklyUsage: "analyticsWeeklyUsage",
  analyticsToolBreakdown: "analyticsToolBreakdown",
  analyticsSubscription: "analyticsSubscription",
  analyticsUpgrade: "analyticsUpgrade",
  analyticsPlanFree: "analyticsPlanFree",
  analyticsPlanPro: "analyticsPlanPro",
  analyticsPlanEnterprise: "analyticsPlanEnterprise",
  analyticsPlanFeatures: "analyticsPlanFeatures",
  analyticsProFeature1: "analyticsProFeature1",
  analyticsProFeature2: "analyticsProFeature2",
  analyticsProFeature3: "analyticsProFeature3",
  analyticsQueries: "analyticsQueries",
  analyticsThisWeek: "analyticsThisWeek",

  // ── Profile ────────────────────────────────────────────────────
  profileTitle: "profileTitle",
  profileSettings: "profileSettings",
  profileEditProfile: "profileEditProfile",
  profileTheme: "profileTheme",
  profileThemeDark: "profileThemeDark",
  profileThemeLight: "profileThemeLight",
  profileLanguage: "profileLanguage",
  profileLanguageEnglish: "profileLanguageEnglish",
  profileLanguageSpanish: "profileLanguageSpanish",
  profilePlan: "profilePlan",
  profileUpgrade: "profileUpgrade",
  profileAppVersion: "profileAppVersion",
  profileLogout: "profileLogout",
  profileLogoutConfirm: "profileLogoutConfirm",
  profileLogoutMessage: "profileLogoutMessage",
  profileLogoutYes: "profileLogoutYes",
  profileLogoutNo: "profileLogoutNo",
  profileJoined: "profileJoined",
  profileNotifications: "profileNotifications",
  profilePrivacy: "profilePrivacy",
  profileHelp: "profileHelp",
  profileRateApp: "profileRateApp",

  // ── Navigation Tabs ────────────────────────────────────────────
  tabDashboard: "tabDashboard",
  tabAnalytics: "tabAnalytics",
  tabProfile: "tabProfile",

  // ── Common ─────────────────────────────────────────────────────
  commonCancel: "commonCancel",
  commonConfirm: "commonConfirm",
  commonClose: "commonClose",
  commonLoading: "commonLoading",
  commonError: "commonError",
  commonRetry: "commonRetry",
  commonSave: "commonSave",
  commonDone: "commonDone",
  commonOk: "commonOk",
  commonBack: "commonBack",
  commonSearch: "commonSearch",
  commonNoData: "commonNoData",
  commonTryAgain: "commonTryAgain",
  commonComingSoon: "commonComingSoon",
  commonNew: "commonNew",
  commonPro: "commonPro",
} as const;

export type StringKey = (typeof Strings)[keyof typeof Strings];
