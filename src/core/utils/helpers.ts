// ─────────────────────────────────────────────────────────────────
// Utility helpers — pure functions, no side-effects
// ─────────────────────────────────────────────────────────────────

/**
 * Returns a greeting based on the current hour.
 * Morning: 5–11, Afternoon: 12–17, Evening: 18–4
 */
export const getGreetingKey = (): "Morning" | "Afternoon" | "Evening" => {
  const hour = new Date().getHours();
  if (hour >= 5 && hour < 12) return "Morning";
  if (hour >= 12 && hour < 18) return "Afternoon";
  return "Evening";
};

/**
 * Formats a timestamp Date object to a human-readable time string.
 * e.g. "3:42 PM"
 */
export const formatTime = (date: Date): string => {
  return date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
};

/**
 * Formats a Date to a relative "time ago" string.
 * e.g. "just now", "5 min ago", "2 hrs ago"
 */
export const timeAgo = (date: Date): string => {
  const now = new Date();
  const diffMs = now.getTime() - date.getTime();
  const diffSec = Math.floor(diffMs / 1000);
  const diffMin = Math.floor(diffSec / 60);
  const diffHour = Math.floor(diffMin / 60);
  const diffDay = Math.floor(diffHour / 24);

  if (diffSec < 30) return "just now";
  if (diffMin < 60) return `${diffMin} min ago`;
  if (diffHour < 24) return `${diffHour} hr${diffHour > 1 ? "s" : ""} ago`;
  return `${diffDay} day${diffDay > 1 ? "s" : ""} ago`;
};

/**
 * Generates a unique ID string — for messages, activities, etc.
 */
export const generateId = (): string => {
  return `${Date.now()}_${Math.random().toString(36).slice(2, 9)}`;
};

/**
 * Picks a random element from an array.
 */
export const pickRandom = <T>(arr: T[]): T => {
  return arr[Math.floor(Math.random() * arr.length)];
};

/**
 * Truncates text to maxLength and adds ellipsis if needed.
 */
export const truncate = (text: string, maxLength: number): string => {
  if (text.length <= maxLength) return text;
  return text.slice(0, maxLength - 3) + "...";
};

/**
 * Counts words in a string.
 */
export const wordCount = (text: string): number => {
  if (!text.trim()) return 0;
  return text.trim().split(/\s+/).length;
};

/**
 * Simulates an AI text summarization by extracting the first ~20% of
 * sentences and appending a closing sentence.
 * This is purely dummy logic for UI demonstration.
 */
export const simulateSummarize = (text: string): string => {
  const sentences = text
    .split(/(?<=[.!?])\s+/)
    .filter((s) => s.trim().length > 10);
  const keepCount = Math.max(2, Math.ceil(sentences.length * 0.2));
  const summary = sentences.slice(0, keepCount).join(" ");
  return (
    summary +
    (summary.endsWith(".") ? "" : ".") +
    " This is an AI-generated summary highlighting the key points from the original text."
  );
};

/**
 * Clamps a number between min and max.
 */
export const clamp = (val: number, min: number, max: number): number =>
  Math.min(Math.max(val, min), max);

/**
 * Formats a large number with commas.
 * e.g. 4820 → "4,820"
 */
export const formatNumber = (n: number): string => n.toLocaleString("en-US");

/**
 * Returns a percentage color based on the change value.
 * Positive → green, negative → red, zero → gray
 */
export const changeColor = (change: number): string => {
  if (change > 0) return "#10B981";
  if (change < 0) return "#EF4444";
  return "#9CA3AF";
};

/**
 * Simulates a network-like delay with a Promise.
 */
export const delay = (ms: number): Promise<void> =>
  new Promise((resolve) => setTimeout(resolve, ms));
