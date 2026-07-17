import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Zap, Sparkles, Coins, ExternalLink } from "lucide-react";
import { Navigation } from "@/components/landing/navigation";
import { FooterSection } from "@/components/landing/footer-section";
import { MODELS, MODEL_CATEGORIES, PROVIDERS, type ModelCategory } from "@/lib/models";
import { formatUSD } from "@/lib/pricing";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "All AI Models",
  description:
    "Browse all 15 AI models with real specs from official documentation. Compare context windows, max output, and pricing.",
};

const categoryBadge: Record<ModelCategory, { color: string; icon: typeof Zap; id: string }> = {
  premium: { color: "from-amber-500/20 to-orange-500/20 border-amber-500/30", icon: Sparkles, id: "premium" },
  mid: { color: "from-blue-500/20 to-cyan-500/20 border-blue-500/30", icon: Zap, id: "mid" },
  budget: { color: "from-green-500/20 to-emerald-500/20 border-green-500/30", icon: Coins, id: "budget" },
};

export default function ModelsPage() {
  const categories: ModelCategory[] = ["premium", "mid", "budget"];

  return (
    <>
      <Navigation />
      <main className="relative min-h-screen overflow-x-hidden noise-overlay pt-32">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12 pb-32">
          <div className="mb-16">
            <span className="inline-flex items-center gap-3 text-sm font-mono text-muted-foreground mb-6">
              <span className="w-8 h-px bg-foreground/30" />
              {MODELS.length} model — specs dari official docs
            </span>
            <h1 className="text-5xl lg:text-7xl font-display tracking-tight mb-6">
              Semua model AI
              <br />
              <span className="text-stroke">dengan data real.</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl">
              Context window, max output, pricing — semua langsung dari official
              documentation masing-masing provider. Klik model untuk lihat detail lengkap.
            </p>
          </div>

          {categories.map((cat) => {
            const catModels = MODELS.filter((m) => m.category === cat);
            const meta = MODEL_CATEGORIES[cat];
            const Icon = categoryBadge[cat].icon;

            return (
              <section key={cat} id={categoryBadge[cat].id} className="mb-20 scroll-mt-24">
                <div className="flex items-center justify-between mb-8">
                  <div className="flex items-center gap-4">
                    <div
                      className={cn(
                        "w-12 h-12 rounded-xl flex items-center justify-center border bg-gradient-to-br",
                        categoryBadge[cat].color
                      )}
                    >
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <h2 className="text-3xl font-display">{meta.label}</h2>
                      <p className="text-sm text-muted-foreground">
                        {meta.description}
                      </p>
                    </div>
                  </div>
                  <div className="text-sm font-mono text-muted-foreground">
                    {catModels.length} model
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-foreground/10">
                  {catModels.map((model) => (
                    <div
                      key={model.id}
                      className="group relative bg-background p-8 transition-all duration-500 hover:bg-foreground/[0.02]"
                    >
                      <Link
                        href={`/models/${model.id}`}
                        aria-label={`View details for ${model.name}`}
                        className="absolute inset-0 z-10"
                      />
                      <div className="relative pointer-events-none">
                        <div className="flex items-start justify-between mb-4">
                          <div>
                            <div className="text-xs font-mono text-muted-foreground mb-1 uppercase">
                              {PROVIDERS[model.provider].name}
                            </div>
                            <h3 className="text-2xl font-display group-hover:translate-x-1 transition-transform">
                              {model.name}
                            </h3>
                          </div>
                          <ArrowRight className="w-5 h-5 text-muted-foreground group-hover:text-foreground group-hover:translate-x-1 transition-all" />
                        </div>

                        <p className="text-sm text-muted-foreground mb-6 line-clamp-2 min-h-[40px]">
                          {model.tagline}
                        </p>

                        <div className="space-y-2 text-xs font-mono pb-4 border-b border-foreground/10">
                          <div className="flex justify-between">
                            <span className="text-muted-foreground">Context</span>
                            <span>{model.contextWindow}</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-muted-foreground">Max output</span>
                            <span>{model.maxOutputTokens.toLocaleString("id-ID")} tok</span>
                          </div>
                          <div className="flex justify-between">
                            <span className="text-muted-foreground">Vision</span>
                            <span>{model.features.vision ? "Yes" : "No"}</span>
                          </div>
                        </div>

                        <div className="pt-4 flex items-end justify-between">
                          <div>
                            <div className="text-xs text-muted-foreground font-mono">
                              {formatUSD(model.pricing.input)}/M in
                            </div>
                            <div className="text-xs text-muted-foreground font-mono">
                              {formatUSD(model.pricing.output)}/M out
                            </div>
                          </div>
                          <a
                            href={model.source}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="relative z-20 text-xs font-mono text-muted-foreground hover:text-foreground underline underline-offset-4 inline-flex items-center gap-1 pointer-events-auto"
                          >
                            source
                            <ExternalLink className="w-3 h-3" />
                          </a>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            );
          })}
        </div>
      </main>
      <FooterSection />
    </>
  );
}
