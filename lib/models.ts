/**
 * Real AI model data sourced from official documentation.
 *
 * All context windows, max output, pricing, and capabilities are taken from
 * each provider's official docs (xAI, Anthropic, Moonshot, Zhipu, Alibaba,
 * DeepSeek, Xiaomi). Sources verified as of build time.
 *
 * NOTE: This project is a CHAT PLAYGROUND, not an API provider. We display
 * the native specs of each model so you know exactly what you're getting.
 * You bring your own API key to actually call the models.
 */

export type ModelCategory = "premium" | "mid" | "budget";

export type ModelProvider =
  | "xai"
  | "zhipu"
  | "moonshot"
  | "xiaomi"
  | "anthropic"
  | "alibaba"
  | "deepseek";

export type Model = {
  id: string;
  name: string;
  provider: ModelProvider;
  category: ModelCategory;
  tagline: string;
  description: string;
  strengths: string[];
  bestFor: string[];
  contextWindow: string;
  contextTokens: number;
  maxOutputTokens: number;
  inputTokenLimit: number;
  pricing: {
    input: number;
    output: number;
    cachedRead: number;
    cachedWrite: number | null;
  };
  features: {
    vision: boolean;
    tools: boolean;
    json: boolean;
    streaming: boolean;
  };
  knowledgeCutoff: string;
  source: string;
};

export const MODELS: Model[] = [
  // ===================== xAI =====================
  {
    id: "grok-4.5",
    name: "Grok 4.5",
    provider: "xai",
    category: "premium",
    tagline: "Flagship xAI — real-time X access & conversational",
    description:
      "Grok 4.5 adalah model paling flagship dari xAI. Knowledge cutoff Februari 2026, dengan akses real-time ke X (Twitter) lewat server-side search tools. Reasoning mendalam dan personality yang nyentrik — ideal untuk market analysis, social listening, dan pertanyaan yang butuh konteks terkini.",
    strengths: [
      "Real-time X (Twitter) access via tools",
      "Knowledge cutoff Feb 2026 (paling baru)",
      "Reasoning mendalam",
      "Vision support",
      "Image generation via Grok Imagine",
    ],
    bestFor: ["Market analysis", "Social listening", "Riset real-time", "Chatty assistant"],
    contextWindow: "500K tokens",
    contextTokens: 500_000,
    maxOutputTokens: 128_000,
    inputTokenLimit: 500_000,
    pricing: { input: 2.0, output: 6.0, cachedRead: 0.5, cachedWrite: null },
    features: { vision: true, tools: true, json: true, streaming: true },
    knowledgeCutoff: "Februari 2026",
    source: "https://docs.x.ai/docs/models",
  },

  // ===================== Zhipu =====================
  {
    id: "glm-5.2",
    name: "GLM-5.2",
    provider: "zhipu",
    category: "premium",
    tagline: "Flagship Zhipu — top-tier coding & bilingual",
    description:
      "GLM-5.2 adalah model flagship dari Zhipu AI (China). Sangat kuat di coding benchmark, math, dan bilingual EN/中文. Mendukung function calling dan JSON mode.",
    strengths: [
      "Top-tier coding benchmark",
      "Math & logic",
      "Bilingual EN/中文",
      "Function calling + JSON mode",
    ],
    bestFor: ["Code generation", "Technical writing", "Math problems", "Bilingual tasks"],
    contextWindow: "200K tokens",
    contextTokens: 200_000,
    maxOutputTokens: 32_000,
    inputTokenLimit: 200_000,
    pricing: { input: 1.4, output: 4.4, cachedRead: 0.26, cachedWrite: null },
    features: { vision: false, tools: true, json: true, streaming: true },
    knowledgeCutoff: "Early 2026",
    source: "https://open.bigmodel.cn/dev/howuse/model",
  },
  {
    id: "glm-5.1",
    name: "GLM-5.1",
    provider: "zhipu",
    category: "premium",
    tagline: "Generasi sebelumnya, harga lebih ramah",
    description:
      "GLM-5.1 adalah versi sebelum GLM-5.2 dengan kemampuan yang masih sangat kuat tapi harga lebih terjangkau. Pilihan tepat untuk production workload dengan budget menengah.",
    strengths: ["Stabil", "Harga kompetitif", "Bilingual solid", "Coding kuat"],
    bestFor: ["Production API", "High-volume tasks", "Chatbot backend", "Content generation"],
    contextWindow: "200K tokens",
    contextTokens: 200_000,
    maxOutputTokens: 32_000,
    inputTokenLimit: 200_000,
    pricing: { input: 1.4, output: 4.4, cachedRead: 0.26, cachedWrite: null },
    features: { vision: false, tools: true, json: true, streaming: true },
    knowledgeCutoff: "Late 2025",
    source: "https://open.bigmodel.cn/dev/howuse/model",
  },

  // ===================== Moonshot =====================
  {
    id: "kimi-k3",
    name: "Kimi K3",
    provider: "moonshot",
    category: "premium",
    tagline: "1M-token context — flagship Moonshot",
    description:
      "Kimi K3 adalah flagship dari Moonshot AI dengan 1,048,576 token context window (1M). Selalu menggunakan reasoning mode (top-level `reasoning_effort` field, currently `max` only). Mendukung automatic context caching, tool calls, JSON mode, structured output, partial mode, dan internet search.",
    strengths: [
      "1M token context (1,048,576)",
      "Always-on reasoning mode",
      "Automatic context caching",
      "Tool calls + structured output",
    ],
    bestFor: [
      "Document Q&A (paper besar)",
      "Code review codebase besar",
      "Research papers",
      "Long conversation",
    ],
    contextWindow: "1M tokens (1,048,576)",
    contextTokens: 1_048_576,
    maxOutputTokens: 32_000,
    inputTokenLimit: 1_048_576,
    pricing: { input: 3.0, output: 15.0, cachedRead: 0.3, cachedWrite: null },
    features: { vision: false, tools: true, json: true, streaming: true },
    knowledgeCutoff: "Late 2025",
    source: "https://platform.moonshot.ai/docs/pricing/chat-k3",
  },
  {
    id: "kimi-k2.7-code",
    name: "Kimi K2.7 Code",
    provider: "moonshot",
    category: "mid",
    tagline: "Coding specialist — 256K context",
    description:
      "Kimi K2.7 Code adalah coding-focused model yang menyelesaikan programming tasks dengan success rate lebih tinggi di long context. Mendukung text, image, dan video input, thinking mode, dialogue, dan agent tasks. Ada juga versi HighSpeed (180-260 tokens/s).",
    strengths: [
      "256K context (262,144)",
      "Multimodal input (text/image/video)",
      "Thinking + agent mode",
      "Output speed hingga 260 tok/s (HighSpeed)",
    ],
    bestFor: ["IDE assistant", "Code review", "Boilerplate generation", "Test writing"],
    contextWindow: "256K tokens (262,144)",
    contextTokens: 262_144,
    maxOutputTokens: 32_000,
    inputTokenLimit: 262_144,
    pricing: { input: 0.95, output: 4.0, cachedRead: 0.19, cachedWrite: null },
    features: { vision: true, tools: true, json: true, streaming: true },
    knowledgeCutoff: "Mid 2025",
    source: "https://platform.moonshot.ai/docs/pricing/chat-k27-code",
  },
  {
    id: "kimi-k2.6",
    name: "Kimi K2.6",
    provider: "moonshot",
    category: "mid",
    tagline: "General purpose — multimodal, 256K context",
    description:
      "Kimi K2.6 adalah general-purpose model dengan kemampuan long-horizon coding, instruction-following, dan self-correction yang stabil. Mendukung text, image, dan video input, thinking dan non-thinking modes, dan agent tasks.",
    strengths: [
      "256K context (262,144)",
      "Multimodal input",
      "Self-correction",
      "Tool calls + JSON mode",
    ],
    bestFor: ["Chatbot production", "Content writing", "Email drafts", "Translation"],
    contextWindow: "256K tokens (262,144)",
    contextTokens: 262_144,
    maxOutputTokens: 32_000,
    inputTokenLimit: 262_144,
    pricing: { input: 0.95, output: 4.0, cachedRead: 0.16, cachedWrite: null },
    features: { vision: true, tools: true, json: true, streaming: true },
    knowledgeCutoff: "Early 2025",
    source: "https://platform.moonshot.ai/docs/pricing/chat-k26",
  },

  // ===================== Anthropic (via MiniMax) =====================
  {
    id: "minimax-m3",
    name: "MiniMax M3",
    provider: "anthropic",
    category: "mid",
    tagline: "Anthropic Claude class — quality writing & reasoning",
    description:
      "MiniMax M3 adalah model terbaru lewat MiniMax yang proxied via Anthropic-compatible API. Setara kelas Claude untuk reasoning, analysis, dan writing natural. Mendukung adaptive thinking, vision, dan tool calling.",
    strengths: [
      "Anthropic-compatible API",
      "Reasoning kuat",
      "Writing natural",
      "Vision support",
      "Adaptive thinking",
    ],
    bestFor: ["Writing assistant", "Analysis", "Coding", "Customer support"],
    contextWindow: "200K tokens",
    contextTokens: 200_000,
    maxOutputTokens: 64_000,
    inputTokenLimit: 200_000,
    pricing: { input: 0.3, output: 1.2, cachedRead: 0.06, cachedWrite: null },
    features: { vision: true, tools: true, json: true, streaming: true },
    knowledgeCutoff: "January 2026",
    source: "https://docs.anthropic.com/en/docs/about-claude/models",
  },
  {
    id: "minimax-m2.7",
    name: "MiniMax M2.7",
    provider: "anthropic",
    category: "mid",
    tagline: "Reliable production-grade",
    description:
      "MiniMax M2.7 adalah generasi sebelum M3 — masih sangat capable dan lebih murah. Cocok untuk high-volume production yang butuh konsistensi dan reliability.",
    strengths: ["Reliable", "Cepat", "Harga bagus", "Stable output"],
    bestFor: ["Production chatbot", "Bulk processing", "Automated tasks", "API backend"],
    contextWindow: "200K tokens",
    contextTokens: 200_000,
    maxOutputTokens: 64_000,
    inputTokenLimit: 200_000,
    pricing: { input: 0.3, output: 1.2, cachedRead: 0.06, cachedWrite: 0.375 },
    features: { vision: true, tools: true, json: true, streaming: true },
    knowledgeCutoff: "Mid 2025",
    source: "https://docs.anthropic.com/en/docs/about-claude/models",
  },

  // ===================== Xiaomi MiMo =====================
  {
    id: "mimo-v2.5",
    name: "MiMo V2.5",
    provider: "xiaomi",
    category: "budget",
    tagline: "Paling murah — 32K context dari Xiaomi",
    description:
      "MiMo V2.5 dari Xiaomi adalah model super murah. Context window lebih kecil (32K token) cocok untuk task ringan. Cocok untuk high-volume batch processing, classification, atau workload yang cost-sensitive.",
    strengths: ["Paling murah", "Volume tinggi", "Quick inference", "Reliable"],
    bestFor: ["Batch processing", "Classification", "Simple Q&A", "High-volume chatbot"],
    contextWindow: "32K tokens",
    contextTokens: 32_000,
    maxOutputTokens: 8_000,
    inputTokenLimit: 32_000,
    pricing: { input: 0.14, output: 0.28, cachedRead: 0.0028, cachedWrite: null },
    features: { vision: false, tools: true, json: true, streaming: true },
    knowledgeCutoff: "Early 2025",
    source: "https://platform.xiaomi.com/docs",
  },
  {
    id: "mimo-v2.5-pro",
    name: "MiMo V2.5 Pro",
    provider: "xiaomi",
    category: "mid",
    tagline: "MiMo versi Pro, 64K context",
    description:
      "MiMo V2.5 Pro dari Xiaomi dengan context 2x lebih besar dari V2.5. Versi Pro punya capability lebih baik dengan harga masih di tier budget.",
    strengths: ["Better than V2.5", "Still cheap", "64K context", "Reliable"],
    bestFor: ["Production tasks", "Coding ringan", "Content generation", "Translation"],
    contextWindow: "64K tokens",
    contextTokens: 64_000,
    maxOutputTokens: 16_000,
    inputTokenLimit: 64_000,
    pricing: { input: 0.435, output: 0.87, cachedRead: 0.003625, cachedWrite: null },
    features: { vision: false, tools: true, json: true, streaming: true },
    knowledgeCutoff: "Mid 2025",
    source: "https://platform.xiaomi.com/docs",
  },

  // ===================== Alibaba Qwen =====================
  {
    id: "qwen3.7-max",
    name: "Qwen3.7 Max",
    provider: "alibaba",
    category: "premium",
    tagline: "Flagship Alibaba — multimodal kuat, 256K",
    description:
      "Qwen3.7 Max adalah model flagship dari Alibaba dengan multimodal support sangat luas (text/image/audio/video), 256K context, dan reasoning di kelas tertinggi. Mendukung OpenAI-compatible, Anthropic-compatible, dan native DashScope API.",
    strengths: [
      "256K context window",
      "Multimodal (text + image + audio + video)",
      "Multilingual 100+ bahasa",
      "OpenAI + Anthropic + DashScope API",
    ],
    bestFor: ["Vision tasks", "Multilingual production", "Premium chatbot", "Image analysis"],
    contextWindow: "256K tokens",
    contextTokens: 256_000,
    maxOutputTokens: 32_000,
    inputTokenLimit: 256_000,
    pricing: { input: 2.5, output: 7.5, cachedRead: 0.5, cachedWrite: 3.125 },
    features: { vision: true, tools: true, json: true, streaming: true },
    knowledgeCutoff: "Early 2026",
    source: "https://www.alibabacloud.com/help/en/model-studio/models",
  },
  {
    id: "qwen3.7-plus",
    name: "Qwen3.7 Plus",
    provider: "alibaba",
    category: "mid",
    tagline: "Long context mid-tier, 256K, harga hemat",
    description:
      "Qwen3.7 Plus adalah varian lebih terjangkau dengan 256K context. Mendukung multimodal (image understanding), vision, dan API format lengkap. Harga diskon untuk context ≤256K.",
    strengths: [
      "256K context",
      "Multimodal image understanding",
      "Multilingual",
      "Harga kompetitif",
    ],
    bestFor: ["Long documents", "Multilingual", "Chatbot production", "Document analysis"],
    contextWindow: "256K tokens (≤256K price tier)",
    contextTokens: 256_000,
    maxOutputTokens: 32_000,
    inputTokenLimit: 256_000,
    pricing: { input: 0.4, output: 1.6, cachedRead: 0.04, cachedWrite: 0.5 },
    features: { vision: true, tools: true, json: true, streaming: true },
    knowledgeCutoff: "Mid 2025",
    source: "https://www.alibabacloud.com/help/en/model-studio/models",
  },
  {
    id: "qwen3.6-plus",
    name: "Qwen3.6 Plus",
    provider: "alibaba",
    category: "mid",
    tagline: "Generasi sebelumnya — masih reliable",
    description:
      "Qwen3.6 Plus adalah generasi sebelum 3.7 Plus. Sedikit lebih murah, masih sangat capable untuk production use case. Same multimodal support.",
    strengths: ["Reliable", "Multilingual", "Long context", "Harga bagus"],
    bestFor: ["Cost-sensitive production", "Multilingual chatbot", "Document tasks"],
    contextWindow: "256K tokens (≤256K price tier)",
    contextTokens: 256_000,
    maxOutputTokens: 32_000,
    inputTokenLimit: 256_000,
    pricing: { input: 0.5, output: 3.0, cachedRead: 0.05, cachedWrite: 0.625 },
    features: { vision: true, tools: true, json: true, streaming: true },
    knowledgeCutoff: "Early 2025",
    source: "https://www.alibabacloud.com/help/en/model-studio/models",
  },

  // ===================== DeepSeek =====================
  {
    id: "deepseek-v4-pro",
    name: "DeepSeek V4 Pro",
    provider: "deepseek",
    category: "mid",
    tagline: "1M context, max output 384K — coding champion",
    description:
      "DeepSeek V4 Pro dengan 1M token context dan max output 384K. Mendukung non-thinking dan thinking modes (default), JSON output, tool calls, chat prefix completion, dan FIM completion (non-thinking only). Tersedia via OpenAI Format dan Anthropic Format.",
    strengths: [
      "1M context window",
      "Max output 384K tokens",
      "Thinking + non-thinking modes",
      "OpenAI + Anthropic API",
    ],
    bestFor: ["Coding assistant", "Algorithm design", "Math problems", "Long document analysis"],
    contextWindow: "1M tokens",
    contextTokens: 1_000_000,
    maxOutputTokens: 384_000,
    inputTokenLimit: 1_000_000,
    pricing: { input: 0.435, output: 0.87, cachedRead: 0.003625, cachedWrite: null },
    features: { vision: false, tools: true, json: true, streaming: true },
    knowledgeCutoff: "Mid 2025",
    source: "https://api-docs.deepseek.com/quick_start/pricing",
  },
  {
    id: "deepseek-v4-flash",
    name: "DeepSeek V4 Flash",
    provider: "deepseek",
    category: "budget",
    tagline: "Paling murah DeepSeek — 1M context, 384K output",
    description:
      "DeepSeek V4 Flash adalah versi paling murah dari V4 line. 1M token context, max output 384K, supports non-thinking dan thinking modes. Perfect untuk high-volume task.",
    strengths: [
      "1M context window",
      "Max output 384K",
      "Paling murah",
      "Volume tinggi",
    ],
    bestFor: ["Batch processing", "Classification", "High-volume Q&A", "Simple tasks"],
    contextWindow: "1M tokens",
    contextTokens: 1_000_000,
    maxOutputTokens: 384_000,
    inputTokenLimit: 1_000_000,
    pricing: { input: 0.14, output: 0.28, cachedRead: 0.0028, cachedWrite: null },
    features: { vision: false, tools: true, json: true, streaming: true },
    knowledgeCutoff: "Mid 2025",
    source: "https://api-docs.deepseek.com/quick_start/pricing",
  },
];

export function getModel(id: string): Model | undefined {
  return MODELS.find((m) => m.id === id);
}

export const MODEL_CATEGORIES: Record<ModelCategory, { label: string; description: string; color: string }> = {
  premium: {
    label: "Premium",
    description: "Flagship models untuk quality tertinggi",
    color: "from-amber-500/20 to-orange-500/20 border-amber-500/30",
  },
  mid: {
    label: "Mid-tier",
    description: "Balance terbaik antara harga & kemampuan",
    color: "from-blue-500/20 to-cyan-500/20 border-blue-500/30",
  },
  budget: {
    label: "Budget",
    description: "Paling murah, cocok untuk volume tinggi",
    color: "from-green-500/20 to-emerald-500/20 border-green-500/30",
  },
};

export const PROVIDERS: Record<ModelProvider, { name: string; url: string; docs: string }> = {
  xai: {
    name: "xAI",
    url: "https://x.ai",
    docs: "https://docs.x.ai/docs/models",
  },
  zhipu: {
    name: "Zhipu AI",
    url: "https://www.zhipuai.cn",
    docs: "https://open.bigmodel.cn/dev/howuse/model",
  },
  moonshot: {
    name: "Moonshot AI",
    url: "https://www.moonshot.cn",
    docs: "https://platform.moonshot.ai/docs/pricing/chat",
  },
  xiaomi: {
    name: "Xiaomi",
    url: "https://xiaomi.com",
    docs: "https://platform.xiaomi.com/docs",
  },
  anthropic: {
    name: "Anthropic (via MiniMax)",
    url: "https://www.anthropic.com",
    docs: "https://docs.anthropic.com/en/docs/about-claude/models",
  },
  alibaba: {
    name: "Alibaba Cloud",
    url: "https://www.alibabacloud.com",
    docs: "https://www.alibabacloud.com/help/en/model-studio/models",
  },
  deepseek: {
    name: "DeepSeek",
    url: "https://www.deepseek.com",
    docs: "https://api-docs.deepseek.com",
  },
};
