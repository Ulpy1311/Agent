"use client";

import Link from "next/link";
import { ArrowRight, MessageSquare, Wand2, Code2, FileText } from "lucide-react";
import { useInView } from "@/hooks/use-in-view";
import { cn } from "@/lib/utils";
import { TOOLS } from "@/lib/tools";

const examples = [
  {
    icon: Wand2,
    title: "Generate ide konten",
    prompt: "Bikin 10 ide caption Instagram untuk brand kopi lokal yang target anak muda",
  },
  {
    icon: Code2,
    title: "Debug code",
    prompt: "Kenapa useEffect ini jalan 2x di React 19?",
  },
  {
    icon: FileText,
    title: "Ringkas dokumen",
    prompt: "Ringkas PDF 80 halaman ini jadi bullet points untuk exec summary",
  },
  {
    icon: MessageSquare,
    title: "Brainstorm strategy",
    prompt: "Bantu brainstorm strategi go-to-market untuk SaaS B2B target UMKM di Indonesia",
  },
];

export function ChatPreview() {
  const { ref, inView } = useInView<HTMLDivElement>({ threshold: 0.1 });

  return (
    <section
      ref={ref}
      className="relative py-24 lg:py-32 border-t border-foreground/10"
    >
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          <div
            className={cn(
              "transition-all duration-700",
              inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            )}
          >
            <span className="inline-flex items-center gap-3 text-sm font-mono text-muted-foreground mb-6">
              <span className="w-8 h-px bg-foreground/30" />
              Chat UI · {TOOLS.length} tools
            </span>
            <h2 className="text-4xl lg:text-6xl font-display tracking-tight mb-8">
              Lebih dari sekadar chat.
            </h2>
            <p className="text-xl text-muted-foreground leading-relaxed mb-8">
              AI yang bisa akses internet, eksekusi code, baca file, generate
              gambar, dan terintegrasi dengan workflow kamu. Bukan cuma jawab
              pertanyaan — tapi benar-benar menyelesaikan task.
            </p>
            <Link
              href="/about"
              className="inline-flex items-center gap-2 text-sm font-medium border-b border-foreground/30 hover:border-foreground pb-1"
            >
              Pelajari cara pakai
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div
            className={cn(
              "border border-foreground/10 rounded-2xl overflow-hidden transition-all duration-700 delay-200",
              inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            )}
          >
            <div className="p-4 border-b border-foreground/10 flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-foreground/20" />
              <div className="w-3 h-3 rounded-full bg-foreground/20" />
              <div className="w-3 h-3 rounded-full bg-foreground/20" />
              <div className="ml-4 text-xs font-mono text-muted-foreground">
                MiniMax M3
              </div>
            </div>
            <div className="p-6 space-y-4 bg-foreground/[0.01]">
              {examples.map((ex, i) => (
                <Link
                  key={i}
                  href="/chat"
                  className="block w-full text-left p-3 border border-foreground/10 rounded-lg hover:border-foreground/30 hover:bg-background transition-all group"
                >
                  <div className="flex items-start gap-3">
                    <ex.icon className="w-4 h-4 mt-0.5 text-muted-foreground group-hover:text-foreground shrink-0" />
                    <div className="min-w-0">
                      <div className="text-sm font-medium mb-0.5">
                        {ex.title}
                      </div>
                      <div className="text-xs text-muted-foreground line-clamp-1">
                        {ex.prompt}
                      </div>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
