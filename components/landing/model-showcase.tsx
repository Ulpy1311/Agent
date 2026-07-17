"use client";

import Link from "next/link";
import { ArrowRight, Zap } from "lucide-react";
import { useInView } from "@/hooks/use-in-view";
import { MODELS, MODEL_CATEGORIES } from "@/lib/models";
import { formatUSD } from "@/lib/pricing";
import { cn } from "@/lib/utils";

const FEATURED_IDS = [
  "grok-4.5",
  "glm-5.2",
  "kimi-k3",
  "minimax-m3",
  "qwen3.7-max",
  "deepseek-v4-pro",
  "mimo-v2.5",
  "deepseek-v4-flash",
];

export function ModelShowcase() {
  const { ref, inView } = useInView<HTMLDivElement>({ threshold: 0.1 });
  const featured = MODELS.filter((m) => FEATURED_IDS.includes(m.id));

  return (
    <section
      ref={ref}
      className="relative py-24 lg:py-32 border-t border-foreground/10"
    >
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
        <div className="mb-16 lg:mb-24">
          <span
            className={cn(
              "inline-flex items-center gap-3 text-sm font-mono text-muted-foreground mb-6 transition-all duration-700",
              inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            )}
          >
            <span className="w-8 h-px bg-foreground/30" />
            {MODELS.length} model — data langsung dari official docs
          </span>
          <h2
            className={cn(
              "text-4xl lg:text-6xl font-display tracking-tight transition-all duration-700 delay-100",
              inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            )}
          >
            Specs native, bukan angka main-main.
            <br />
            <span className="text-muted-foreground">Context window, max output, pricing — semua real.</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-foreground/10">
          {featured.map((model, idx) => {
            const cat = MODEL_CATEGORIES[model.category];
            return (
              <Link
                key={model.id}
                href={`/models/${model.id}`}
                className={cn(
                  "group relative bg-background p-8 transition-all duration-500 hover:bg-foreground/[0.02]",
                  inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
                )}
                style={{ transitionDelay: `${idx * 50}ms` }}
              >
                <div className="flex items-start justify-between mb-4">
                  <span
                    className={cn(
                      "px-2 py-0.5 text-xs font-mono bg-gradient-to-br",
                      cat.color,
                      "border border-foreground/10"
                    )}
                  >
                    {cat.label}
                  </span>
                  <Zap className="w-4 h-4 text-muted-foreground group-hover:text-foreground transition-colors" />
                </div>

                <h3 className="text-2xl font-display mb-1 group-hover:translate-x-1 transition-transform">
                  {model.name}
                </h3>
                <p className="text-xs text-muted-foreground font-mono mb-4 uppercase">
                  {model.provider}
                </p>
                <p className="text-sm text-muted-foreground mb-6 line-clamp-2">
                  {model.tagline}
                </p>

                <div className="space-y-2 text-xs font-mono text-muted-foreground">
                  <div className="flex justify-between">
                    <span>Context</span>
                    <span className="text-foreground">{model.contextWindow}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Max output</span>
                    <span className="text-foreground">
                      {model.maxOutputTokens.toLocaleString("id-ID")} tokens
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span>Pricing</span>
                    <span className="text-foreground">
                      {formatUSD(model.pricing.input)}/{formatUSD(model.pricing.output)}
                    </span>
                  </div>
                </div>
                <div className="text-[10px] text-muted-foreground font-mono mt-2">
                  per 1M tokens (in/out)
                </div>

                <div className="mt-6 flex items-center text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity">
                  Detail specs
                  <ArrowRight className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" />
                </div>
              </Link>
            );
          })}
        </div>

        <div className="mt-12 text-center">
          <Link
            href="/models"
            className="inline-flex items-center gap-2 text-sm font-medium hover:underline underline-offset-4"
          >
            Lihat semua {MODELS.length} model
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
