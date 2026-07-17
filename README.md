# Optimus AI Playground

A **chat playground UI** to explore and compare 15 leading AI models from 7 providers in one place. **Not** an API provider — bring your own API key.

## Why this exists

There are tons of AI models out there — Grok 4.5, GLM-5.2, Kimi K3, MiniMax M3, Qwen 3.7, DeepSeek V4, MiMo V2.5, etc. Each has its own context window, max output, pricing, and quirks. This playground lets you:

- See all models side-by-side with their **real native specs** (sourced from official docs)
- Switch between models in the same chat UI
- Bring your own API key — pay providers directly, no markup

## Pages

| Route | Description |
|-------|-------------|
| `/` | Landing — hero, model showcase, chat preview, tools preview |
| `/models` | All 15 models grouped by tier (premium/mid/budget) |
| `/models/[modelId]` | Per-model detail — context window, max output, capabilities, native pricing, source link |
| `/chat` | Chat playground with model selector + 12 toggleable tools + BYO API key |
| `/tools` | 12 tools/skills documentation (search, compute, creative, dev, productivity) |
| `/about` | How to use, why playground not provider, code examples |

## 15 Models (with real native specs from official docs)

**Premium (flagship):**
- Grok 4.5 — xAI · 500K context · $2/$6/$0.50 per 1M tok
- GLM-5.2 — Zhipu · 200K context · $1.40/$4.40/$0.26
- GLM-5.1 — Zhipu · 200K context · $1.40/$4.40/$0.26
- Kimi K3 — Moonshot · **1M context** · $3/$15/$0.30
- Qwen3.7 Max — Alibaba · 256K context · $2.50/$7.50/$0.50

**Mid-tier:**
- MiniMax M3 — Anthropic-class · 200K · $0.30/$1.20/$0.06
- MiniMax M2.7 — Anthropic-class · 200K · $0.30/$1.20/$0.06
- Kimi K2.7 Code — Moonshot · 256K · $0.95/$4/$0.19
- Kimi K2.6 — Moonshot · 256K · $0.95/$4/$0.16
- Qwen3.7 Plus — Alibaba · 256K · $0.40/$1.60/$0.04
- Qwen3.6 Plus — Alibaba · 256K · $0.50/$3.00/$0.05
- DeepSeek V4 Pro — DeepSeek · **1M context, 384K max output** · $0.435/$0.87/$0.003625
- MiMo V2.5 Pro — Xiaomi · 64K · $0.435/$0.87/$0.003625

**Budget:**
- MiMo V2.5 — Xiaomi · 32K · $0.14/$0.28/$0.0028
- DeepSeek V4 Flash — DeepSeek · **1M context, 384K max output** · $0.14/$0.28/$0.0028

All pricing is **native from each provider's official docs** — see `source` field in `lib/models.ts` for direct links.

## How to use

1. Pick a model from `/models`
2. Click "Official docs" to get an API key from that provider
3. Go to `/chat`, click the 🔑 icon in the sidebar, paste your key
4. Start chatting — pay provider directly with their native pricing

Your API key is stored only in your browser's localStorage. Optimus never sees it.

## Tech Stack

- **Framework:** Next.js 16.2.10 (App Router, Turbopack)
- **Runtime:** React 19.2
- **Styling:** Tailwind CSS v4 + shadcn/ui
- **Fonts:** `next/font/google` (Instrument Sans/Serif/Mono)
- **Icons:** lucide-react
- **Security:** CSP + HSTS + X-Frame-Options via `next.config.ts`

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Dev server (Turbopack) |
| `npm run build` | Production build |
| `npm run start` | Production server |
| `npm run lint` | ESLint |

## Project Structure

```
app/
  layout.tsx                    # Root layout + metadata
  page.tsx                      # Landing
  error.tsx, global-error.tsx   # Error boundaries
  loading.tsx, not-found.tsx    # Loading & 404
  icon.svg, apple-icon.png      # Favicons
  models/
    page.tsx                    # All models grid
    [modelId]/
      page.tsx                  # Per-model detail (SSG × 15)
  chat/
    page.tsx                    # Chat playground (BYO key)
  tools/
    page.tsx                    # All 12 tools
  about/
    page.tsx                    # How to use + code examples
components/
  ui/                           # shadcn/ui primitives
  landing/                      # Landing sections
hooks/
  use-in-view.ts                # IntersectionObserver hook
lib/
  utils.ts                      # cn() helper
  config.ts                     # SITE, NAV, FOOTER, SECTIONS
  models.ts                     # 15 model data (real specs)
  pricing.ts                    # Cost calculator (native pricing only)
  tools.ts                      # 12 tools data
```

## Notes

- This is a **playground/demo**, not a service. No accounts, no subscriptions, no payment processing.
- All pricing data is **native from each provider** — Optimus adds 0% markup.
- API key is stored in browser localStorage only.
- Chat responses are demo responses in `/chat` until you connect your API key.
- Each model page links to its official documentation for verification.
