import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Check, ExternalLink, Eye, Wrench, FileJson, Zap } from "lucide-react";
import { Navigation } from "@/components/landing/navigation";
import { FooterSection } from "@/components/landing/footer-section";
import { MODELS, getModel, MODEL_CATEGORIES, PROVIDERS } from "@/lib/models";
import { formatUSD } from "@/lib/pricing";
import { cn } from "@/lib/utils";

type Params = { modelId: string };

export async function generateStaticParams() {
  return MODELS.map((m) => ({ modelId: m.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<Params>;
}): Promise<Metadata> {
  const { modelId } = await params;
  const model = getModel(modelId);
  if (!model) return { title: "Model not found" };

  return {
    title: `${model.name} — ${model.contextWindow} context`,
    description: model.tagline,
  };
}

export default async function ModelDetailPage({
  params,
}: {
  params: Promise<Params>;
}) {
  const { modelId } = await params;
  const model = getModel(modelId);
  if (!model) notFound();

  const cat = MODEL_CATEGORIES[model.category];
  const provider = PROVIDERS[model.provider];

  return (
    <>
      <Navigation />
      <main className="relative min-h-screen overflow-x-hidden noise-overlay pt-32">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12 pb-32">
          <Link
            href="/models"
            className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground mb-12 group"
          >
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
            All models
          </Link>

          <div className="grid lg:grid-cols-3 gap-12 mb-20">
            <div className="lg:col-span-2">
              <div className="flex items-center gap-3 mb-6 flex-wrap">
                <span
                  className={cn(
                    "px-3 py-1 text-xs font-mono border bg-gradient-to-br",
                    cat.color
                  )}
                >
                  {cat.label}
                </span>
                <span className="text-sm font-mono text-muted-foreground uppercase">
                  {provider.name}
                </span>
                {model.features.vision && (
                  <span className="inline-flex items-center gap-1 text-xs font-mono text-muted-foreground">
                    <Eye className="w-3 h-3" />
                    Vision
                  </span>
                )}
              </div>
              <h1 className="text-5xl lg:text-7xl font-display tracking-tight mb-6">
                {model.name}
              </h1>
              <p className="text-2xl text-muted-foreground leading-relaxed mb-8">
                {model.tagline}
              </p>
              <p className="text-lg text-foreground/80 leading-relaxed">
                {model.description}
              </p>

              <div className="flex flex-col sm:flex-row gap-4 mt-10">
                <Link
                  href={`/chat?model=${model.id}`}
                  className="inline-flex items-center justify-center gap-2 bg-foreground hover:bg-foreground/90 text-background px-8 h-14 rounded-full font-medium transition-colors group"
                >
                  Try {model.name} in chat
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Link>
                <a
                  href={model.source}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 border border-foreground/20 hover:border-foreground hover:bg-foreground/5 px-8 h-14 rounded-full font-medium transition-colors"
                >
                  Official docs
                  <ExternalLink className="w-4 h-4" />
                </a>
              </div>
            </div>

            <div className="border border-foreground/10 rounded-2xl p-6 bg-foreground/[0.01] space-y-4 h-fit">
              <h2 className="text-xs font-mono uppercase text-muted-foreground mb-2">
                Native specs
              </h2>
              <div>
                <div className="text-xs font-mono text-muted-foreground mb-1">
                  Context window
                </div>
                <div className="text-xl font-display">{model.contextWindow}</div>
                <div className="text-xs text-muted-foreground mt-1 font-mono">
                  {model.contextTokens.toLocaleString("id-ID")} tokens
                </div>
              </div>
              <div className="pt-4 border-t border-foreground/10">
                <div className="text-xs font-mono text-muted-foreground mb-1">
                  Max output
                </div>
                <div className="text-xl font-display">
                  {model.maxOutputTokens.toLocaleString("id-ID")} tokens
                </div>
              </div>
              <div className="pt-4 border-t border-foreground/10">
                <div className="text-xs font-mono text-muted-foreground mb-1">
                  Input limit
                </div>
                <div className="text-xl font-display">
                  {model.inputTokenLimit.toLocaleString("id-ID")} tokens
                </div>
              </div>
              <div className="pt-4 border-t border-foreground/10">
                <div className="text-xs font-mono text-muted-foreground mb-1">
                  Knowledge cutoff
                </div>
                <div className="text-sm font-medium">{model.knowledgeCutoff}</div>
              </div>
            </div>
          </div>

          {/* Features */}
          <div className="grid md:grid-cols-2 gap-px bg-foreground/10 mb-20">
            <div className="bg-background p-8">
              <h2 className="text-2xl font-display mb-6">Strengths</h2>
              <ul className="space-y-3">
                {model.strengths.map((s) => (
                  <li key={s} className="flex items-start gap-3">
                    <Check className="w-4 h-4 mt-1 shrink-0" aria-hidden="true" />
                    <span>{s}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="bg-background p-8">
              <h2 className="text-2xl font-display mb-6">Best for</h2>
              <ul className="space-y-3">
                {model.bestFor.map((b) => (
                  <li key={b} className="flex items-start gap-3">
                    <Check className="w-4 h-4 mt-1 shrink-0" aria-hidden="true" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Capabilities */}
          <section className="mb-20">
            <h2 className="text-3xl lg:text-4xl font-display mb-8">Capabilities</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <CapabilityCard
                label="Vision"
                enabled={model.features.vision}
                icon={<Eye className="w-5 h-5" />}
              />
              <CapabilityCard
                label="Tool Calls"
                enabled={model.features.tools}
                icon={<Wrench className="w-5 h-5" />}
              />
              <CapabilityCard
                label="JSON Mode"
                enabled={model.features.json}
                icon={<FileJson className="w-5 h-5" />}
              />
              <CapabilityCard
                label="Streaming"
                enabled={model.features.streaming}
                icon={<Zap className="w-5 h-5" />}
              />
            </div>
          </section>

          {/* Pricing detail */}
          <section className="mb-20">
            <h2 className="text-3xl lg:text-4xl font-display mb-4">
              Native pricing
            </h2>
            <p className="text-muted-foreground mb-8 max-w-2xl">
              Pricing langsung dari official provider. Optimus tidak mark up — kamu bayar
              persis harga provider ke provider, dengan API key kamu sendiri.
            </p>
            <div className="border border-foreground/10 rounded-2xl overflow-hidden">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-foreground/10 bg-foreground/[0.02]">
                    <th className="text-left p-4 text-xs font-mono uppercase text-muted-foreground">
                      Type
                    </th>
                    <th className="text-right p-4 text-xs font-mono uppercase text-muted-foreground">
                      Price per 1M tokens
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b border-foreground/5">
                    <td className="p-4 font-medium">Input</td>
                    <td className="p-4 text-right font-mono">
                      {formatUSD(model.pricing.input)}
                    </td>
                  </tr>
                  <tr className="border-b border-foreground/5">
                    <td className="p-4 font-medium">Output</td>
                    <td className="p-4 text-right font-mono">
                      {formatUSD(model.pricing.output)}
                    </td>
                  </tr>
                  <tr className="border-b border-foreground/5">
                    <td className="p-4 font-medium">Cached Read</td>
                    <td className="p-4 text-right font-mono">
                      {formatUSD(model.pricing.cachedRead)}
                    </td>
                  </tr>
                  {model.pricing.cachedWrite !== null && (
                    <tr>
                      <td className="p-4 font-medium">Cached Write</td>
                      <td className="p-4 text-right font-mono">
                        {formatUSD(model.pricing.cachedWrite)}
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </section>

          {/* Source */}
          <section className="mb-20">
            <h2 className="text-3xl lg:text-4xl font-display mb-8">Source</h2>
            <div className="border border-foreground/10 rounded-2xl p-8 bg-foreground/[0.01]">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <div className="text-xs font-mono text-muted-foreground mb-2 uppercase">
                    Provider
                  </div>
                  <a
                    href={provider.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-lg font-medium hover:underline inline-flex items-center gap-1"
                  >
                    {provider.name}
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
                <div>
                  <div className="text-xs font-mono text-muted-foreground mb-2 uppercase">
                    Documentation
                  </div>
                  <a
                    href={model.source}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-sm font-mono break-all hover:underline inline-flex items-center gap-1"
                  >
                    {model.source}
                    <ExternalLink className="w-3 h-3 shrink-0" />
                  </a>
                </div>
              </div>
            </div>
          </section>

          <section className="text-center">
            <Link
              href="/chat"
              className="inline-flex items-center gap-2 text-lg font-medium border-b border-foreground/30 hover:border-foreground pb-1"
            >
              Try {model.name} in chat playground
              <ArrowRight className="w-4 h-4" />
            </Link>
          </section>
        </div>
      </main>
      <FooterSection />
    </>
  );
}

function CapabilityCard({ label, enabled, icon }: { label: string; enabled: boolean; icon: React.ReactNode }) {
  return (
    <div
      className={cn(
        "p-4 border rounded-xl flex items-center gap-3",
        enabled ? "border-foreground/20 bg-foreground/[0.02]" : "border-foreground/10 opacity-50"
      )}
    >
      <div
        className={cn(
          "w-10 h-10 rounded-lg flex items-center justify-center",
          enabled ? "bg-foreground text-background" : "bg-foreground/10 text-muted-foreground"
        )}
      >
        {icon}
      </div>
      <div>
        <div className="text-sm font-medium">{label}</div>
        <div className="text-xs text-muted-foreground font-mono">
          {enabled ? "Supported" : "Not supported"}
        </div>
      </div>
    </div>
  );
}
