# AI Tools Hub 🤖

> A portfolio-grade, production-style React Native application demonstrating clean architecture, modern SaaS UI/UX, and professional mobile engineering best practices.

![React Native](https://img.shields.io/badge/React%20Native-0.73.4-61DAFB?style=flat-square&logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-5.0-3178C6?style=flat-square&logo=typescript)
![Zustand](https://img.shields.io/badge/Zustand-4.5-orange?style=flat-square)
![License](https://img.shields.io/badge/License-MIT-green?style=flat-square)

---

## 🎯 Project Overview

**AI Tools Hub** is a simulated AI-powered productivity mobile app that packages multiple AI tools into a single unified interface. The app contains no real backend or API calls — all logic is simulated using dummy data and local state — making it a perfect portfolio showcase for frontend architecture, UI craft, and TypeScript discipline.

The app is designed to look and feel like a **funded SaaS startup MVP**, demonstrating how senior mobile engineers structure production-grade applications.

---

## 📸 Screenshots

> _(Add your screenshots here after running the app)_

| Dashboard                                    | AI Chat                            | Image Generator                              |
| -------------------------------------------- | ---------------------------------- | -------------------------------------------- |
| ![Dashboard](docs/screenshots/dashboard.png) | ![Chat](docs/screenshots/chat.png) | ![Image Gen](docs/screenshots/image-gen.png) |

| Summarizer                                     | Voice Assistant                      | Analytics                                    | Profile                                  |
| ---------------------------------------------- | ------------------------------------ | -------------------------------------------- | ---------------------------------------- |
| ![Summarizer](docs/screenshots/summarizer.png) | ![Voice](docs/screenshots/voice.png) | ![Analytics](docs/screenshots/analytics.png) | ![Profile](docs/screenshots/profile.png) |

---

## 🎬 Demo GIF

> _(Record a demo with [Kap](https://getkap.co/) or [LICEcap](https://www.cockos.com/licecap/) and replace below)_

![App Demo](docs/demo.gif)

---

## ✨ Feature Breakdown

### 1. Dashboard Screen

- Personalized time-based greeting (Morning / Afternoon / Evening)
- AI Tools grid with spring-press animations and accent colors
- Usage stats cards with animated slide-in and trend indicators
- Recent activity feed with type-specific icons and timestamps
- Pull-to-refresh gesture support

### 2. AI Chat Tool _(ChatGPT-style UI)_

- Full conversation interface with user + AI message bubbles
- Animated typing indicator with bouncing dots
- Message timestamps
- Clear chat button with confirmation modal
- Predefined smart AI responses (13 unique responses)
- Auto-scrolls to latest message

### 3. AI Image Generator

- Multi-line prompt input with character guidance
- Horizontal quick-prompt chips for inspiration
- Fake 2–3 second generation delay with loading state
- Displays a randomly selected placeholder image
- "Save" and "Share" action buttons (simulated)

### 4. AI Text Summarizer

- Large text input with live character + word counter
- One-tap sample text loader (AI article)
- Simulated summarization with reduction % badge
- Copy-to-clipboard button with feedback confirmation
- Reduction percentage calculation (original vs. summary words)

### 5. Voice Assistant

- Animated microphone button (multi-ring pulse on listening)
- Wave bars animation synced to listening state
- 3-second auto-stop with fake transcript generation
- Displayed user transcript and AI spoken response
- Color-coded status messages (listening → processing → done)

### 6. Analytics Screen

- Animated vertical bar chart (7-day usage history, no dependency)
- Tool usage breakdown with horizontal progress bars
- Subscription plan card (Free / Pro / Enterprise states)
- Toggle between Free and Pro plans for demo
- Feature list with dynamic styling per plan tier

### 7. Profile Screen

- User avatar, name, email, and member-since date
- Theme toggle (Light ↔ Dark) with instant app-wide update
- Language toggle (English ↔ Spanish) with instant string swap
- App version, help, privacy, notifications settings
- Logout with modal confirmation (resets after 2s for demo)

---

## 🏗️ Architecture Explanation

This project follows **Feature-Based Architecture** — a scalable pattern where each product domain (feature) owns its own screens, components, and logic. The `core/` module holds all shared, reusable infrastructure.

### Why Feature-Based?

- Easy to scale: add a new AI tool by creating a new folder under `features/`
- Team-friendly: multiple developers can work on different features without conflicts
- Clear boundaries: no "where does this go?" questions
- Mirrors how real production teams at companies like Linear, Vercel, and Notion structure codebases

---

## 📁 Folder Structure

```
src/
├── core/                         # Shared infrastructure — never feature-specific
│   ├── components/               # Reusable UI components (AppButton, AppCard, etc.)
│   ├── constants/
│   │   ├── dummyData.ts          # All fake/simulated data (single source of truth)
│   │   └── strings.ts            # All string keys (no hardcoded strings in components)
│   ├── theme/
│   │   ├── colors.ts             # Design color palette
│   │   ├── lightTheme.ts         # Light mode theme tokens
│   │   ├── darkTheme.ts          # Dark mode theme tokens
│   │   └── ThemeProvider.tsx     # Context + useTheme hook
│   ├── localization/
│   │   ├── translations.ts       # English + Spanish strings
│   │   └── LanguageProvider.tsx  # Context + useLanguage hook
│   ├── hooks/
│   │   └── useAnimatedValue.ts   # Animated.Value helper hook
│   ├── utils/
│   │   └── helpers.ts            # Pure utility functions
│   └── types/
│       └── index.ts              # All TypeScript type definitions
│
├── features/
│   ├── dashboard/
│   │   ├── components/           # UsageStatCard, AIToolCard, ActivityListItem
│   │   └── screens/              # DashboardScreen
│   ├── chat/
│   │   ├── components/           # ChatBubble, TypingIndicator
│   │   └── screens/              # ChatScreen
│   ├── image-generator/
│   │   └── screens/              # ImageGeneratorScreen
│   ├── summarizer/
│   │   └── screens/              # SummarizerScreen
│   ├── voice-assistant/
│   │   ├── components/           # WaveAnimation
│   │   └── screens/              # VoiceAssistantScreen
│   ├── analytics/
│   │   ├── components/           # BarChart, PieChart
│   │   └── screens/              # AnalyticsScreen
│   └── profile/
│       ├── components/           # ProfileSettingRow
│       └── screens/              # ProfileScreen
│
├── navigation/
│   └── AppNavigator.tsx          # Root Stack + Bottom Tab navigation
│
├── store/
│   └── useAppStore.ts            # Zustand global store
│
App.tsx                           # Root component
index.js                          # React Native entry point
```

---

## 🛠️ Tech Stack

| Technology                 | Purpose                           | Version  |
| -------------------------- | --------------------------------- | -------- |
| **React Native**           | Cross-platform mobile framework   | 0.73.4   |
| **TypeScript**             | Static typing throughout codebase | 5.0      |
| **React Navigation**       | Stack + Bottom Tab navigation     | 6.x      |
| **Zustand**                | Global state management           | 4.5      |
| **Context API**            | Theme + Language provider         | Built-in |
| **React Native Safe Area** | Notch/inset handling              | 4.8      |
| **React Native Screens**   | Native screen optimization        | 3.29     |

**No chart libraries needed** — custom animated bar/pie charts built with React Native `Animated` API.

**No icon libraries needed** — emoji-based icons for zero dependency overhead.

---

## 🚀 How to Run

### Prerequisites

- Node.js >= 18
- React Native CLI environment set up
- Android Studio (for Android) or Xcode (for iOS)

### Installation

```bash
# Clone the repo
git clone https://github.com/Ali508208/ai-tools-hub.git
cd ai-tools-hub

# Install dependencies
npm install
# or
yarn install

# iOS only — install pods
cd ios && pod install && cd ..
```

### Running the App

```bash
# Start Metro bundler
npm start

# Run on Android
npm run android

# Run on iOS
npm run ios
```

### TypeScript Check

```bash
npm run type-check
```

### Lint

```bash
npm run lint
```

---

## 💼 Why This Project is Portfolio-Ready

### 1. Real-World Architecture

Implements Feature-Based Architecture — the same pattern used by high-growth startups and enterprise teams. Demonstrates that you can structure a codebase for a team of 10+, not just yourself.

### 2. No Shortcuts in Typing

Strict TypeScript throughout — no `any` types, properly typed navigation params, store shape, theme tokens, and component props.

### 3. State Management Strategy

Demonstrates when to use **Zustand** (global feature state: messages, usage, subscription) vs **Context API** (cross-cutting concerns: theme, language). This is a real engineering decision, not cargo-culting a library.

### 4. Design System Thinking

The theme system (colors → tokens → lightTheme → darkTheme → ThemeProvider) mirrors a professional design-token system. Every spacing value, border radius, and shadow is consistent and derived from a single source of truth.

### 5. Performance-Conscious Animations

All animations use `useNativeDriver: true` where possible. `Animated.Value` is never recreated on re-renders. Spring animations for interactive feedback feel natural.

### 6. Scalability

Adding a new AI tool requires:

1. Create `features/new-tool/screens/` and `features/new-tool/components/`
2. Add a route to `AppNavigator.tsx`
3. Add a card to `AI_TOOLS` in `dummyData.ts`
   That's it. Zero changes to shared infrastructure.

### 7. Accessibility & UX Details

- All tap targets are minimum 44×44px
- `activeOpacity` on every touchable
- Loading states on every async action
- Empty states for every content area
- Confirmation modals for destructive actions
- Pull-to-refresh on dashboard

---

## 🔮 Future Improvements

### Backend Integration

- Replace dummy AI responses with real OpenAI / Anthropic API calls
- User authentication (OAuth via Google/Apple)
- Persistent chat history with SQLite or AsyncStorage

### Features

- Image gallery with saved generation history
- Voice recording with actual Speech-to-Text (expo-speech or react-native-voice)
- Push notifications for AI processing completion
- Shareable AI art feature

### Technical

- React Native Reanimated 3 for GPU-accelerated animations
- React Query for server state management
- Deep linking support
- Accessibility (a11y) audit and improvements
- E2E tests with Detox
- Unit tests with Jest + React Native Testing Library

### UI/UX

- Onboarding flow with animated slides
- Haptic feedback (react-native-haptic-feedback)
- Skeleton screens instead of spinners
- Gesture-based navigation (swipe to dismiss)
- iPad / tablet layout support

---

## 📄 License

MIT — free to use for portfolio, learning, and personal projects.

---

## 🤝 Contributing

This is a portfolio project, but PRs and issues are welcome. If you use this as inspiration for your own portfolio, a star ⭐ would be appreciated!

---

_Built with ❤️ as a portfolio demonstration of senior React Native engineering practices._
