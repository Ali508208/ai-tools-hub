// ─────────────────────────────────────────────────────────────────
// Dummy Data — all fake/simulated data lives here
// ─────────────────────────────────────────────────────────────────

import type {
  AITool,
  ActivityItem,
  ChatMessage,
  ToolUsageStat,
  UserProfile,
  UsageStat,
  WeeklyUsage,
} from "../types";

// ── AI Chat: Predefined smart responses ──────────────────────────
export const AI_RESPONSES: string[] = [
  "That's a fascinating question! Based on current AI research, the most effective approach involves combining transformer architectures with reinforcement learning from human feedback (RLHF). This technique has been instrumental in the success of modern language models.",
  "Great point! Let me break this down for you. The key factors here are: scalability, performance, and maintainability. When building production systems, you want to prioritize these in that order.",
  "I've analyzed your request and here's my recommendation: Start with a solid foundation by defining your core data models, then work outward to your business logic, and finally layer on your UI. This approach ensures clean separation of concerns.",
  "Absolutely! React Native is an excellent choice for cross-platform mobile development. With the new architecture (JSI + Fabric renderer), performance is now nearly on par with native applications.",
  "Here's a concise summary of the topic: Artificial Intelligence encompasses machine learning, deep learning, and neural networks. The recent breakthroughs in large language models have democratized access to powerful AI capabilities.",
  "Interesting! The data suggests a 34% improvement in efficiency when using automated workflows combined with AI-assisted decision-making. This is consistent with industry benchmarks from 2025.",
  "Let me think through this step by step. First, we need to identify the core problem. Then, we can explore multiple solution paths. Finally, we evaluate trade-offs and select the optimal approach.",
  "That's a common challenge in software architecture. The solution I'd recommend is implementing the Repository pattern combined with dependency injection — this gives you testability, flexibility, and clean code.",
  "Based on your description, I'd suggest using a microservices architecture with an API gateway. This provides the scalability you need while keeping services independently deployable.",
  "The concept you're referring to is called 'emergent behavior' in complex systems. It's fascinating how simple rules at the individual level can produce incredibly complex patterns at the system level.",
  "Your question touches on a deep philosophical issue in AI safety research. The alignment problem — ensuring AI systems pursue goals that are beneficial to humanity — is one of the most critical challenges we face.",
  "Sure! Here's a quick code example in TypeScript: `const greet = (name: string): string => \`Hello, \${name}!\`; — clean, typed, and reusable.",
  "The latest benchmarks show GPT-4 and Claude 3 leading in reasoning tasks, while specialized models like Codex and StarCoder outperform on code generation. The gap is narrowing quickly though!",
];

// ── User Profile (dummy) ─────────────────────────────────────────
export const DUMMY_USER: UserProfile = {
  id: "usr_01",
  name: "Alex Johnson",
  email: "alex.johnson@example.com",
  avatarUrl: "https://i.pravatar.cc/150?img=12",
  plan: "pro",
  joinedDate: "January 2025",
};

// ── Dashboard: Usage stats cards ────────────────────────────────
export const USAGE_STATS: UsageStat[] = [
  { label: "Chats Today", value: 24, unit: "msgs", change: 12 },
  { label: "Images Made", value: 7, unit: "imgs", change: -3 },
  { label: "Words Summed", value: 4820, unit: "words", change: 28 },
  { label: "Voice Queries", value: 11, unit: "clips", change: 5 },
];

// ── Analytics: Weekly usage ──────────────────────────────────────
export const WEEKLY_USAGE: WeeklyUsage[] = [
  { day: "Mon", count: 12 },
  { day: "Tue", count: 28 },
  { day: "Wed", count: 19 },
  { day: "Thu", count: 34 },
  { day: "Fri", count: 41 },
  { day: "Sat", count: 22 },
  { day: "Sun", count: 16 },
];

// ── Analytics: Tool usage breakdown ─────────────────────────────
export const TOOL_USAGE_STATS: ToolUsageStat[] = [
  { toolId: "chat", label: "AI Chat", percentage: 45, color: "#7C3AED" },
  {
    toolId: "image_generator",
    label: "Image Gen",
    percentage: 25,
    color: "#2563EB",
  },
  {
    toolId: "summarizer",
    label: "Summarizer",
    percentage: 20,
    color: "#059669",
  },
  {
    toolId: "voice_assistant",
    label: "Voice",
    percentage: 10,
    color: "#D97706",
  },
];

// ── Dashboard: AI Tool cards ─────────────────────────────────────
export const AI_TOOLS: AITool[] = [
  {
    id: "chat",
    titleKey: "toolChat",
    descriptionKey: "toolChatDesc",
    icon: "chatbubbles-outline",
    color: "#7C3AED",
    gradient: ["#7C3AED", "#9D5CF0"],
    route: "Chat",
  },
  {
    id: "image_generator",
    titleKey: "toolImage",
    descriptionKey: "toolImageDesc",
    icon: "image-outline",
    color: "#2563EB",
    gradient: ["#2563EB", "#3B82F6"],
    route: "ImageGenerator",
  },
  {
    id: "summarizer",
    titleKey: "toolSummarizer",
    descriptionKey: "toolSummarizerDesc",
    icon: "document-text-outline",
    color: "#059669",
    gradient: ["#059669", "#10B981"],
    route: "Summarizer",
  },
  {
    id: "voice_assistant",
    titleKey: "toolVoice",
    descriptionKey: "toolVoiceDesc",
    icon: "mic-outline",
    color: "#D97706",
    gradient: ["#D97706", "#F59E0B"],
    route: "VoiceAssistant",
  },
];

// ── Dashboard: Recent activity ───────────────────────────────────
export const RECENT_ACTIVITY: ActivityItem[] = [
  {
    id: "act_1",
    type: "chat",
    title: "Chat session",
    subtitle: "Discussed React Native architecture patterns",
    timestamp: "2 min ago",
    icon: "chatbubbles-outline",
  },
  {
    id: "act_2",
    type: "image",
    title: "Image generated",
    subtitle: '"Futuristic city skyline at sunset"',
    timestamp: "18 min ago",
    icon: "image-outline",
  },
  {
    id: "act_3",
    type: "summary",
    title: "Text summarized",
    subtitle: "Summarized 1,240 words to 180 words",
    timestamp: "1 hr ago",
    icon: "document-text-outline",
  },
  {
    id: "act_4",
    type: "voice",
    title: "Voice query",
    subtitle: '"What is the weather like today?"',
    timestamp: "2 hrs ago",
    icon: "mic-outline",
  },
  {
    id: "act_5",
    type: "chat",
    title: "Chat session",
    subtitle: "Asked about TypeScript generics",
    timestamp: "3 hrs ago",
    icon: "chatbubbles-outline",
  },
  {
    id: "act_6",
    type: "image",
    title: "Image generated",
    subtitle: '"Logo design for a tech startup"',
    timestamp: "5 hrs ago",
    icon: "image-outline",
  },
];

// ── Voice Assistant: Fake transcripts ───────────────────────────
export const VOICE_TRANSCRIPTS: string[] = [
  "What is the weather like today?",
  "Set a reminder for my 3pm meeting.",
  "Tell me a fun fact about space.",
  "What are the latest news headlines?",
  "How do I learn React Native fast?",
  "Convert 100 dollars to euros.",
  "Play some relaxing background music.",
  "What time is it in Tokyo right now?",
];

// ── Voice Assistant: Fake AI spoken responses ────────────────────
export const VOICE_RESPONSES: string[] = [
  "The weather today is partly cloudy with a high of 22°C. Perfect for a walk!",
  "Sure! I've set a reminder for your 3PM meeting. I'll notify you 10 minutes before.",
  "Fun fact: A day on Venus is longer than a year on Venus! It takes 243 Earth days to rotate on its axis but only 225 Earth days to orbit the Sun.",
  "Today's top headlines include breakthroughs in AI research, new space telescope discoveries, and global climate summit agreements.",
  "Start with the official React Native docs, then build small projects. Focus on components, navigation, and state management. Practice daily!",
  "100 US dollars equals approximately 92.4 euros at today's exchange rate.",
  "Playing ambient focus music for you now. Enjoy your productivity session!",
  "It is currently 11:45 PM in Tokyo, Japan. They are in the JST timezone, which is UTC+9.",
];

// ── Image Generator: Sample placeholder prompts ──────────────────
export const IMAGE_PROMPTS: string[] = [
  "A futuristic AI robot in a neon-lit cyberpunk city",
  "Minimalist logo for a SaaS startup on white background",
  "Abstract neural network visualization in purple and blue",
  "Serene mountain landscape at golden hour, photorealistic",
  "Portrait of a thoughtful scientist in a modern laboratory",
];

// ── Summarizer: Sample long text ─────────────────────────────────
export const SAMPLE_TEXT_TO_SUMMARIZE = `Artificial intelligence (AI) has rapidly evolved from a theoretical concept into a transformative technology reshaping virtually every industry. From healthcare and finance to transportation and entertainment, AI systems are increasingly embedded in the fabric of modern life.

At its core, AI refers to the simulation of human intelligence in machines programmed to think and learn. Machine learning — a subset of AI — enables systems to automatically improve from experience without being explicitly programmed. Deep learning, a further subset, uses neural networks with many layers to analyze data at multiple levels of abstraction.

Large Language Models (LLMs) like GPT-4 and Claude represent the latest frontier. Trained on vast datasets spanning the internet, books, and scientific papers, these models can generate human-quality text, answer questions, write code, and engage in complex reasoning tasks.

The economic impact is staggering. McKinsey estimates AI could add $13 trillion to global GDP by 2030. Early adopters report 20-30% improvements in productivity, significant cost reductions, and the ability to offer entirely new products and services.

However, challenges remain. Bias in training data can lead to discriminatory outcomes. Privacy concerns arise when personal data is used to train models. The "black box" nature of many AI systems makes their decisions difficult to explain. And perhaps most critically, questions about job displacement and the long-term societal impact of increasingly capable AI systems demand thoughtful policy responses.

The path forward requires collaboration between technologists, policymakers, ethicists, and society at large. Responsible AI development — prioritizing transparency, fairness, safety, and human oversight — will be essential to realizing AI's enormous potential while mitigating its risks.`;

// ── Fake image placeholder URIs ──────────────────────────────────
export const PLACEHOLDER_IMAGES = [
  "https://picsum.photos/seed/ai1/400/300",
  "https://picsum.photos/seed/ai2/400/300",
  "https://picsum.photos/seed/ai3/400/300",
  "https://picsum.photos/seed/ai4/400/300",
  "https://picsum.photos/seed/ai5/400/300",
];

// ── Initial Chat messages ─────────────────────────────────────────
export const INITIAL_CHAT_MESSAGES: ChatMessage[] = [
  {
    id: "msg_init_1",
    role: "assistant",
    content:
      "👋 Hello! I'm your AI assistant, powered by the latest language model. I can help you with coding, writing, analysis, brainstorming, and much more. What would you like to explore today?",
    timestamp: new Date(Date.now() - 60000),
  },
];
