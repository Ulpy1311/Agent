"use client";

import { useState, useEffect, useRef, Suspense, useMemo, useCallback } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import {
  Send,
  ChevronDown,
  Bot,
  Wrench,
  Paperclip,
  Mic,
  Key,
  ExternalLink,
  Eye,
  EyeOff,
  Info,
  Menu,
  X,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { MODELS, PROVIDERS, type Model } from "@/lib/models";
import { TOOLS } from "@/lib/tools";
import { SITE } from "@/lib/config";

type Message = {
  id: string;
  role: "user" | "assistant" | "system";
  content: string;
  model?: string;
};

const STORAGE_KEY = "optimus:apiKey";
const DEFAULT_MODEL_ID = "minimax-m3";
const DEMO_RESPONSE_DELAY_MS = 600;

const SAMPLE_CONVERSATION: Message[] = [
  {
    id: "sample-1",
    role: "user",
    content: "Bantu brainstorm ide campaign untuk produk kopi lokal. Target anak muda Jakarta.",
  },
  {
    id: "sample-2",
    role: "assistant",
    model: "minimax-m3",
    content: `Tentu! Ini 5 konsep campaign yang cocok untuk produk kopi lokal target anak muda Jakarta:

**1. "Tetep Strong Jam 3 Pagi"**
Positioning: Kopi buat anak Jakarta yang kerja keras. Angle: dark humor, relatable hustle culture.

**2. "Temen Nongkrong Receh"**
Positioning: Kopi enak harga masuk anak kos. Angle: affordable luxury, FOMO social.

**3. "Coffee Run Jakarta"**
Positioning: Pre-order pas macet, sampe 30 menit. Angle: convenience, city life pace.

**4. "Kopi + Skena = Match"**
Positioning: Mix & match kopi dengan outfit OOTD. Angle: social currency Instagram.

**5. "Ritual Pagi Anak Jaksel"**
Positioning: Slow living, mindfulness. Angle: counter-culture, anti-hustle.

Mau gw develop lebih detail salah satu?`,
  },
  {
    id: "sample-3",
    role: "system",
    content:
      "Mode demo. Untuk respons real dari model, buka Settings (ikon kunci), paste API key dari provider, lalu reload. Atau gunakan console provider langsung.",
  },
];

function generateId(): string {
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) {
    return crypto.randomUUID();
  }
  return `id-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
}

function ChatPageContent() {
  const searchParams = useSearchParams();
  const requestedModel = searchParams.get("model");

  const [selectedModel, setSelectedModel] = useState<string>(
    requestedModel && MODELS.some((m) => m.id === requestedModel)
      ? requestedModel
      : DEFAULT_MODEL_ID
  );
  const [modelDropdownOpen, setModelDropdownOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>(SAMPLE_CONVERSATION);
  const [input, setInput] = useState("");
  const [activeTools, setActiveTools] = useState<Set<string>>(new Set());
  const [showApiKey, setShowApiKey] = useState(false);
  const [apiKey, setApiKey] = useState(() => {
    try {
      return localStorage.getItem(STORAGE_KEY) ?? "";
    } catch {
      return "";
    }
  });
  const [showSettings, setShowSettings] = useState(false);
  const [showMobileSidebar, setShowMobileSidebar] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const messagesContainerRef = useRef<HTMLDivElement>(null);
  const isAtBottomRef = useRef(true);

  // Build a lookup map once
  const modelMap = useMemo(
    () => new Map<string, Model>(MODELS.map((m) => [m.id, m])),
    []
  );
  const currentModel = modelMap.get(selectedModel);

  // Persist API key to localStorage on change
  useEffect(() => {
    try {
      if (apiKey) {
        localStorage.setItem(STORAGE_KEY, apiKey);
      } else {
        localStorage.removeItem(STORAGE_KEY);
      }
    } catch {
      // ignore
    }
  }, [apiKey]);

  // Smart auto-scroll: only when user is already at the bottom
  useEffect(() => {
    if (!isAtBottomRef.current) return;
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleScroll = useCallback(() => {
    const el = messagesContainerRef.current;
    if (!el) return;
    const distanceFromBottom = el.scrollHeight - el.scrollTop - el.clientHeight;
    isAtBottomRef.current = distanceFromBottom < 100;
  }, []);

  const handleSend = useCallback(() => {
    const trimmed = input.trim();
    if (!trimmed) return;
    const userMsg: Message = {
      id: generateId(),
      role: "user",
      content: trimmed,
    };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");

    setTimeout(() => {
      const sysMsg: Message = {
        id: generateId(),
        role: "system",
        content: `Mode demo — untuk respons real dari ${currentModel?.name ?? "this model"}, paste API key di Settings (ikon kunci) atau gunakan console provider langsung.`,
      };
      setMessages((prev) => [...prev, sysMsg]);
    }, DEMO_RESPONSE_DELAY_MS);
  }, [input, currentModel]);

  const toggleTool = useCallback((toolId: string) => {
    setActiveTools((prev) => {
      const next = new Set(prev);
      if (next.has(toolId)) next.delete(toolId);
      else next.add(toolId);
      return next;
    });
  }, []);

  const handleKeyDown = useCallback(
    (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
      if (e.key !== "Enter" || e.shiftKey) return;
      // Don't send while composing (CJK IMEs, accent menu, etc.)
      if (e.nativeEvent.isComposing || e.keyCode === 229) return;
      e.preventDefault();
      handleSend();
    },
    [handleSend]
  );

  return (
    <main className="h-screen flex flex-col overflow-hidden noise-overlay">
      <div className="flex-1 flex overflow-hidden pt-20">
        {/* Sidebar */}
        <aside
          aria-label="Model and tools panel"
          className={cn(
            "fixed lg:static inset-y-0 left-0 z-30 w-80 border-r border-foreground/10 bg-background flex flex-col transition-transform duration-300 pt-20 lg:pt-0",
            showMobileSidebar ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
          )}
        >
          <div className="p-4 border-b border-foreground/10 flex items-center justify-between">
            <h2 className="text-xs font-mono text-muted-foreground uppercase">Model</h2>
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={() => setShowSettings(!showSettings)}
                className="p-1.5 hover:bg-foreground/5 rounded transition-colors"
                aria-label={showSettings ? "Hide settings" : "Show settings"}
                aria-expanded={showSettings}
              >
                <Key className="w-3.5 h-3.5 text-muted-foreground" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => setShowMobileSidebar(false)}
                className="lg:hidden p-1.5 hover:bg-foreground/5 rounded transition-colors"
                aria-label="Close panel"
              >
                <X className="w-3.5 h-3.5 text-muted-foreground" aria-hidden="true" />
              </button>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setModelDropdownOpen(!modelDropdownOpen)}
            aria-expanded={modelDropdownOpen}
            aria-haspopup="listbox"
            className="w-full text-left p-4 border-b border-foreground/10 hover:bg-foreground/[0.02] transition-colors"
          >
            <div className="flex items-center justify-between">
              <div>
                <div className="text-xs font-mono text-muted-foreground">
                  {currentModel ? PROVIDERS[currentModel.provider].name : "Unknown model"}
                </div>
                <div className="font-medium">{currentModel?.name ?? "—"}</div>
                <div className="text-[10px] font-mono text-muted-foreground mt-1">
                  {currentModel?.contextWindow}
                </div>
              </div>
              <ChevronDown
                className={cn("w-4 h-4 transition-transform", modelDropdownOpen && "rotate-180")}
                aria-hidden="true"
              />
            </div>
          </button>
          {modelDropdownOpen && (
            <ul
              role="listbox"
              aria-label="Available models"
              className="border-b border-foreground/10 max-h-64 overflow-y-auto"
            >
              {MODELS.map((m) => (
                <li key={m.id} role="option" aria-selected={selectedModel === m.id}>
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedModel(m.id);
                      setModelDropdownOpen(false);
                    }}
                    className={cn(
                      "w-full text-left p-3 hover:bg-foreground/5 transition-colors border-b border-foreground/5 last:border-0",
                      selectedModel === m.id && "bg-foreground/5"
                    )}
                  >
                    <div className="text-xs font-mono text-muted-foreground">
                      {PROVIDERS[m.provider].name}
                    </div>
                    <div className="text-sm font-medium">{m.name}</div>
                    <div className="text-[10px] font-mono text-muted-foreground">
                      {m.contextWindow}
                    </div>
                  </button>
                </li>
              ))}
            </ul>
          )}

          {showSettings && (
            <div className="p-4 border-b border-foreground/10 bg-foreground/[0.02]">
              <label
                htmlFor="api-key-input"
                className="text-xs font-mono text-muted-foreground uppercase mb-2 flex items-center gap-2"
              >
                <Key className="w-3 h-3" aria-hidden="true" />
                API Key (BYO)
              </label>
              <div className="relative">
                <input
                  id="api-key-input"
                  type={showApiKey ? "text" : "password"}
                  value={apiKey}
                  onChange={(e) => setApiKey(e.target.value)}
                  placeholder="sk-..."
                  autoComplete="off"
                  spellCheck={false}
                  className="w-full text-xs font-mono p-2 pr-8 bg-background border border-foreground/20 rounded focus:border-foreground/40 outline-none"
                />
                <button
                  type="button"
                  onClick={() => setShowApiKey(!showApiKey)}
                  className="absolute right-2 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                  aria-label={showApiKey ? "Hide API key" : "Show API key"}
                >
                  {showApiKey ? <EyeOff className="w-3 h-3" aria-hidden="true" /> : <Eye className="w-3 h-3" aria-hidden="true" />}
                </button>
              </div>
              <p className="text-[10px] text-muted-foreground mt-2 font-mono leading-relaxed">
                Disimpan di browser kamu saja (localStorage), tidak dikirim ke server manapun.
                Atau gunakan{" "}
                {currentModel && (
                  <a
                    href={currentModel.source}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline inline-flex items-center gap-0.5"
                  >
                    console provider <ExternalLink className="w-2 h-2" aria-hidden="true" />
                  </a>
                )}
              </p>
            </div>
          )}

          <div className="p-4 flex-1 overflow-y-auto">
            <div className="text-xs font-mono text-muted-foreground mb-3 uppercase flex items-center gap-2">
              <Wrench className="w-3 h-3" aria-hidden="true" />
              Tools ({activeTools.size}/{TOOLS.length})
            </div>
            <ul className="space-y-1">
              {TOOLS.map((tool) => (
                <li key={tool.id}>
                  <button
                    type="button"
                    onClick={() => toggleTool(tool.id)}
                    aria-pressed={activeTools.has(tool.id)}
                    className={cn(
                      "w-full text-left p-2 rounded-md text-sm transition-colors flex items-center gap-2",
                      activeTools.has(tool.id)
                        ? "bg-foreground/10 text-foreground"
                        : "hover:bg-foreground/5 text-muted-foreground"
                    )}
                  >
                    <span
                      aria-hidden="true"
                      className={cn(
                        "w-3 h-3 rounded-sm border shrink-0",
                        activeTools.has(tool.id)
                          ? "bg-foreground border-foreground"
                          : "border-foreground/30"
                      )}
                    />
                    <span className="truncate">{tool.name}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="p-4 border-t border-foreground/10 text-xs font-mono text-muted-foreground">
            <div className="flex items-center gap-2 mb-1">
              <span className="w-2 h-2 rounded-full bg-amber-500" aria-hidden="true" />
              <span>Demo mode</span>
            </div>
            <div>UI playground — connect BYO API key for real responses</div>
          </div>
        </aside>

        {/* Backdrop for mobile sidebar */}
        {showMobileSidebar && (
          <button
            type="button"
            aria-label="Close panel"
            onClick={() => setShowMobileSidebar(false)}
            className="lg:hidden fixed inset-0 bg-foreground/20 backdrop-blur-sm z-20"
          />
        )}

        {/* Chat area */}
        <div className="flex-1 flex flex-col bg-background min-w-0">
          <div className="border-b border-foreground/10 px-4 py-2 flex items-center gap-2">
            <button
              type="button"
              onClick={() => setShowMobileSidebar(true)}
              className="lg:hidden p-2 hover:bg-foreground/5 rounded transition-colors"
              aria-label="Open panel"
            >
              <Menu className="w-5 h-5" aria-hidden="true" />
            </button>
            <h1 className="text-sm font-mono truncate">
              {currentModel?.name ?? "Chat"} · {currentModel?.contextWindow}
            </h1>
            <Link
              href="/models"
              className="ml-auto text-xs font-mono text-muted-foreground hover:text-foreground"
            >
              Models ↗
            </Link>
          </div>
          <div
            ref={messagesContainerRef}
            onScroll={handleScroll}
            className="flex-1 overflow-y-auto px-4 py-8"
            role="log"
            aria-live="polite"
            aria-label="Chat messages"
          >
            <div className="max-w-3xl mx-auto space-y-6">
              {messages.map((msg) => (
                <article
                  key={msg.id}
                  className={cn(
                    "flex gap-3",
                    msg.role === "user" ? "justify-end" : "justify-start"
                  )}
                >
                  {msg.role !== "user" && (
                    <div
                      className={cn(
                        "w-8 h-8 rounded-full flex items-center justify-center shrink-0",
                        msg.role === "system"
                          ? "bg-amber-500/20 text-amber-600"
                          : "bg-foreground/10"
                      )}
                      aria-hidden="true"
                    >
                      {msg.role === "system" ? (
                        <Info className="w-4 h-4" />
                      ) : (
                        <Bot className="w-4 h-4" />
                      )}
                    </div>
                  )}
                  <div
                    className={cn(
                      "max-w-[80%] rounded-2xl px-4 py-3",
                      msg.role === "user"
                        ? "bg-foreground text-background"
                        : msg.role === "system"
                          ? "bg-amber-500/10 border border-amber-500/30 text-amber-700 dark:text-amber-300"
                          : "bg-foreground/[0.03] border border-foreground/10"
                    )}
                  >
                    {msg.model && msg.role === "assistant" && (
                      <div className="text-xs font-mono text-muted-foreground mb-1">
                        {modelMap.get(msg.model)?.name ?? msg.model}
                      </div>
                    )}
                    <div className="text-sm whitespace-pre-wrap leading-relaxed">
                      {msg.content}
                    </div>
                  </div>
                  {msg.role === "user" && (
                    <div
                      className="w-8 h-8 rounded-full bg-foreground flex items-center justify-center shrink-0"
                      aria-hidden="true"
                    >
                      <span className="text-background text-xs font-medium">You</span>
                    </div>
                  )}
                </article>
              ))}
              <div ref={messagesEndRef} />
            </div>
          </div>

          {/* Input */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSend();
            }}
            className="border-t border-foreground/10 px-4 py-4"
          >
            <div className="max-w-3xl mx-auto">
              <div className="flex items-end gap-2 p-3 border border-foreground/20 rounded-2xl bg-background focus-within:border-foreground/40 transition-colors">
                <button
                  type="button"
                  disabled
                  className="p-2 text-muted-foreground/40 cursor-not-allowed"
                  aria-label="Attach file (coming soon)"
                  aria-disabled="true"
                  title="Coming soon"
                >
                  <Paperclip className="w-4 h-4" aria-hidden="true" />
                </button>
                <label htmlFor="chat-input" className="sr-only">
                  Message {currentModel?.name ?? "model"}
                </label>
                <textarea
                  id="chat-input"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={handleKeyDown}
                  placeholder={`Message ${currentModel?.name ?? "model"}…`}
                  rows={1}
                  maxLength={10000}
                  className="flex-1 bg-transparent border-0 outline-none resize-none text-sm placeholder:text-muted-foreground"
                />
                <button
                  type="button"
                  disabled
                  className="p-2 text-muted-foreground/40 cursor-not-allowed"
                  aria-label="Voice input (coming soon)"
                  aria-disabled="true"
                  title="Coming soon"
                >
                  <Mic className="w-4 h-4" aria-hidden="true" />
                </button>
                <button
                  type="submit"
                  disabled={!input.trim()}
                  className="p-2 bg-foreground text-background rounded-lg hover:bg-foreground/90 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
                  aria-label="Send message"
                >
                  <Send className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
              <div className="flex items-center justify-between mt-2 text-xs text-muted-foreground font-mono">
                <div className="flex items-center gap-3 flex-wrap">
                  <span>
                    {currentModel?.contextWindow} · max out {currentModel?.maxOutputTokens.toLocaleString("id-ID")} tok
                  </span>
                  {activeTools.size > 0 && (
                    <span className="flex items-center gap-1">
                      <Wrench className="w-3 h-3" aria-hidden="true" />
                      {activeTools.size} tools
                    </span>
                  )}
                </div>
                <div>{SITE.name} playground</div>
              </div>
            </div>
          </form>
        </div>
      </div>
    </main>
  );
}

export default function ChatPage() {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center">Loading…</div>}>
      <ChatPageContent />
    </Suspense>
  );
}
