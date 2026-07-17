import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Key, Code, ShieldCheck, Sparkles, ExternalLink, Copy } from "lucide-react";
import { Navigation } from "@/components/landing/navigation";
import { FooterSection } from "@/components/landing/footer-section";
import { MODELS, PROVIDERS } from "@/lib/models";
import { formatUSD } from "@/lib/pricing";

export const metadata: Metadata = {
  title: "About — AI Playground",
  description:
    "Optimus is a chat playground UI, NOT an API provider. Learn how to bring your own API key and use real models.",
};

const STEPS = [
  {
    icon: Key,
    title: "1. Get API key dari provider",
    description:
      "Pilih model yang mau kamu coba. Klik link ke console provider di halaman model, daftar, dan generate API key kamu sendiri.",
  },
  {
    icon: Copy,
    title: "2. Paste di Settings (ikon kunci 🔑)",
    description:
      "Buka /chat, klik ikon kunci di sidebar, paste API key. Disimpan cuma di browser kamu — tidak ke server manapun.",
  },
  {
    icon: Sparkles,
    title: "3. Mulai chat dengan model",
    description:
      "Pilih model dari dropdown, tulis prompt, dan dapat respons real langsung dari provider. Bayar sesuai native pricing ke provider.",
  },
];

const SAMPLE_CODE = `// Direct API call (alternatif — tanpa Optimus UI)
import OpenAI from "openai";

const client = new OpenAI({
  apiKey: process.env.GROK_API_KEY,  // your own key
  baseURL: "https://api.x.ai/v1",
});

const response = await client.chat.completions.create({
  model: "grok-4.5",
  messages: [{ role: "user", content: "Hello!" }],
  max_tokens: 1000,
});`;

export default function AboutPage() {
  return (
    <>
      <Navigation />
      <main className="relative min-h-screen overflow-x-hidden noise-overlay pt-32">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12 pb-32">
          <div className="max-w-3xl mb-16">
            <span className="inline-flex items-center gap-3 text-sm font-mono text-muted-foreground mb-6">
              <span className="w-8 h-px bg-foreground/30" />
              About Optimus
            </span>
            <h1 className="text-5xl lg:text-7xl font-display tracking-tight mb-6">
              Playground, bukan provider.
            </h1>
            <p className="text-xl text-muted-foreground leading-relaxed">
              Optimus adalah UI playground buat explore dan compare 15 model AI
              kelas dunia dari 1 tempat. Kami tidak punya API sendiri, tidak
              mark-up pricing, dan tidak menyimpan data kamu. Cukup bawa API
              key kamu sendiri, dan kamu connect langsung ke provider.
            </p>
          </div>

          <section className="mb-20">
            <h2 className="text-3xl lg:text-4xl font-display mb-8">
              Cara pakai
            </h2>
            <div className="grid md:grid-cols-3 gap-px bg-foreground/10">
              {STEPS.map((step) => (
                <div
                  key={step.title}
                  className="bg-background p-8"
                >
                  <div className="w-10 h-10 border border-foreground/10 rounded-lg flex items-center justify-center mb-4">
                    <step.icon className="w-5 h-5" />
                  </div>
                  <h3 className="font-display text-lg mb-2">{step.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {step.description}
                  </p>
                </div>
              ))}
            </div>
          </section>

          <section className="mb-20">
            <h2 className="text-3xl lg:text-4xl font-display mb-4">
              Native pricing dari provider
            </h2>
            <p className="text-muted-foreground mb-8 max-w-2xl">
              Optimus tidak mark-up. Kamu bayar persis harga yang provider
              charge — token input, output, dan cache read/write persis seperti
              yang tertulis di official docs mereka. Di bawah ini contoh
              perbandingan:
            </p>
            <div className="border border-foreground/10 rounded-2xl overflow-hidden">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-foreground/10 bg-foreground/[0.02]">
                    <th className="text-left p-4 text-xs font-mono uppercase text-muted-foreground">Model</th>
                    <th className="text-left p-4 text-xs font-mono uppercase text-muted-foreground">Provider</th>
                    <th className="text-right p-4 text-xs font-mono uppercase text-muted-foreground">Input/M</th>
                    <th className="text-right p-4 text-xs font-mono uppercase text-muted-foreground">Output/M</th>
                    <th className="text-left p-4 text-xs font-mono uppercase text-muted-foreground">Provider link</th>
                  </tr>
                </thead>
                <tbody>
                  {MODELS.slice(0, 8).map((m) => (
                    <tr key={m.id} className="border-b border-foreground/5">
                      <td className="p-4 font-medium">{m.name}</td>
                      <td className="p-4 text-sm text-muted-foreground font-mono">
                        {PROVIDERS[m.provider].name}
                      </td>
                      <td className="p-4 text-right font-mono">{formatUSD(m.pricing.input)}</td>
                      <td className="p-4 text-right font-mono">{formatUSD(m.pricing.output)}</td>
                      <td className="p-4 text-xs">
                        <a
                          href={m.source}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 underline underline-offset-4 hover:text-foreground"
                        >
                          docs <ExternalLink className="w-3 h-3" />
                        </a>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <Link
              href="/models"
              className="inline-flex items-center gap-2 text-sm font-medium mt-4 hover:underline underline-offset-4"
            >
              Lihat semua 15 model
              <ArrowRight className="w-4 h-4" />
            </Link>
          </section>

          <section className="mb-20">
            <h2 className="text-3xl lg:text-4xl font-display mb-4">
              Atau pakai API langsung
            </h2>
            <p className="text-muted-foreground mb-8 max-w-2xl">
              Tidak mau pakai UI? Setiap model punya OpenAI-compatible atau
              Anthropic-compatible endpoint langsung dari provider. Optimus
              cuma UI sugar di atas — kamu 100% bisa skip dan call API
              langsung dari kode kamu.
            </p>
            <div className="border border-foreground/10 rounded-2xl overflow-hidden">
              <div className="bg-foreground/[0.02] p-4 border-b border-foreground/10 flex items-center justify-between">
                <span className="text-xs font-mono text-muted-foreground">Example: Grok 4.5</span>
                <span className="text-xs font-mono text-muted-foreground">Node.js / TypeScript</span>
              </div>
              <pre className="p-4 text-xs font-mono overflow-x-auto">
                {SAMPLE_CODE}
              </pre>
            </div>
          </section>

          <section className="mb-20 grid md:grid-cols-3 gap-4">
            <div className="p-6 border border-foreground/10 rounded-2xl">
              <ShieldCheck className="w-6 h-6 mb-3" />
              <h3 className="font-display text-lg mb-2">No data stored</h3>
              <p className="text-sm text-muted-foreground">
                API key disimpan di localStorage browser kamu. Conversation
                history tidak dikirim ke server Optimus.
              </p>
            </div>
            <div className="p-6 border border-foreground/10 rounded-2xl">
              <Code className="w-6 h-6 mb-3" />
              <h3 className="font-display text-lg mb-2">Open source UI</h3>
              <p className="text-sm text-muted-foreground">
                Self-host kalau mau. Semua kode ada di GitHub. Modify sesuai
                kebutuhan kamu.
              </p>
            </div>
            <div className="p-6 border border-foreground/10 rounded-2xl">
              <Sparkles className="w-6 h-6 mb-3" />
              <h3 className="font-display text-lg mb-2">Native specs only</h3>
              <p className="text-sm text-muted-foreground">
                Data context window, max output, dan pricing langsung dari
                official docs — bukan angka karangan.
              </p>
            </div>
          </section>

          <div className="text-center">
            <Link
              href="/chat"
              className="inline-flex items-center gap-2 bg-foreground hover:bg-foreground/90 text-background px-8 h-14 rounded-full font-medium transition-colors group"
            >
              Buka Chat Playground
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>
      </main>
      <FooterSection />
    </>
  );
}
