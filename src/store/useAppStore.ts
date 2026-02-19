// ─────────────────────────────────────────────────────────────────
// useAppStore — Zustand global store
// Manages: chat messages, usage tracking, subscription, activity
// ─────────────────────────────────────────────────────────────────
import { create } from "zustand";
import type {
  ActivityItem,
  ChatMessage,
  SubscriptionPlan,
  UsageStat,
} from "../core/types";
import {
  INITIAL_CHAT_MESSAGES,
  RECENT_ACTIVITY,
  USAGE_STATS,
} from "../core/constants/dummyData";
import { generateId } from "../core/utils/helpers";

// ── State shape ──────────────────────────────────────────────────
interface AppState {
  // Chat
  chatMessages: ChatMessage[];
  isChatTyping: boolean;

  // Usage stats (dashboard cards)
  usageStats: UsageStat[];

  // Recent activity feed
  recentActivity: ActivityItem[];

  // Subscription plan
  subscriptionPlan: SubscriptionPlan;

  // Image generator
  generatedImageUrl: string | null;
  isGeneratingImage: boolean;
  lastImagePrompt: string;

  // Summarizer
  summaryResult: string;
  isSummarizing: boolean;

  // Voice
  voiceTranscript: string;
  voiceResponse: string;
  isListening: boolean;
  isVoiceProcessing: boolean;
}

// ── Action shape ─────────────────────────────────────────────────
interface AppActions {
  // Chat
  addChatMessage: (message: ChatMessage) => void;
  setIsChatTyping: (typing: boolean) => void;
  clearChat: () => void;

  // Activity
  addActivity: (item: ActivityItem) => void;

  // Usage
  incrementUsage: (index: number) => void;

  // Subscription
  setSubscriptionPlan: (plan: SubscriptionPlan) => void;

  // Image
  setGeneratedImage: (url: string | null) => void;
  setIsGeneratingImage: (loading: boolean) => void;
  setLastImagePrompt: (prompt: string) => void;

  // Summarizer
  setSummaryResult: (result: string) => void;
  setIsSummarizing: (loading: boolean) => void;

  // Voice
  setVoiceTranscript: (text: string) => void;
  setVoiceResponse: (text: string) => void;
  setIsListening: (listening: boolean) => void;
  setIsVoiceProcessing: (processing: boolean) => void;
  clearVoice: () => void;
}

type AppStore = AppState & AppActions;

export const useAppStore = create<AppStore>((set) => ({
  // ── Initial state ─────────────────────────────────────────────
  chatMessages: INITIAL_CHAT_MESSAGES,
  isChatTyping: false,

  usageStats: USAGE_STATS,
  recentActivity: RECENT_ACTIVITY,

  subscriptionPlan: "pro",

  generatedImageUrl: null,
  isGeneratingImage: false,
  lastImagePrompt: "",

  summaryResult: "",
  isSummarizing: false,

  voiceTranscript: "",
  voiceResponse: "",
  isListening: false,
  isVoiceProcessing: false,

  // ── Chat actions ──────────────────────────────────────────────
  addChatMessage: (message: ChatMessage) =>
    set((state) => ({ chatMessages: [...state.chatMessages, message] })),

  setIsChatTyping: (typing: boolean) => set({ isChatTyping: typing }),

  clearChat: () => set({ chatMessages: INITIAL_CHAT_MESSAGES }),

  // ── Activity actions ──────────────────────────────────────────
  addActivity: (item: ActivityItem) =>
    set((state) => ({
      recentActivity: [
        { ...item, id: generateId() },
        ...state.recentActivity.slice(0, 9), // keep max 10 items
      ],
    })),

  // ── Usage actions ─────────────────────────────────────────────
  incrementUsage: (index: number) =>
    set((state) => {
      const updated = [...state.usageStats];
      if (updated[index]) {
        updated[index] = {
          ...updated[index],
          value: updated[index].value + 1,
        };
      }
      return { usageStats: updated };
    }),

  // ── Subscription actions ──────────────────────────────────────
  setSubscriptionPlan: (plan: SubscriptionPlan) =>
    set({ subscriptionPlan: plan }),

  // ── Image actions ─────────────────────────────────────────────
  setGeneratedImage: (url: string | null) => set({ generatedImageUrl: url }),
  setIsGeneratingImage: (loading: boolean) =>
    set({ isGeneratingImage: loading }),
  setLastImagePrompt: (prompt: string) => set({ lastImagePrompt: prompt }),

  // ── Summarizer actions ────────────────────────────────────────
  setSummaryResult: (result: string) => set({ summaryResult: result }),
  setIsSummarizing: (loading: boolean) => set({ isSummarizing: loading }),

  // ── Voice actions ─────────────────────────────────────────────
  setVoiceTranscript: (text: string) => set({ voiceTranscript: text }),
  setVoiceResponse: (text: string) => set({ voiceResponse: text }),
  setIsListening: (listening: boolean) => set({ isListening: listening }),
  setIsVoiceProcessing: (processing: boolean) =>
    set({ isVoiceProcessing: processing }),
  clearVoice: () =>
    set({ voiceTranscript: "", voiceResponse: "", isListening: false }),
}));
