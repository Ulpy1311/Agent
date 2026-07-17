"use client";

import Link from "next/link";
import { ArrowRight, Search, Link as LinkIcon, Calculator, Image as ImageIcon, Terminal, FileText, Calendar, Mail, Code, GitBranch, Eye, CheckSquare } from "lucide-react";
import { useInView } from "@/hooks/use-in-view";
import { TOOLS } from "@/lib/tools";
import { cn } from "@/lib/utils";

const iconMap: Record<string, typeof Search> = {
  Search,
  Link: LinkIcon,
  Calculator,
  Terminal,
  Image: ImageIcon,
  Eye,
  Code,
  FileText,
  GitBranch,
  Calendar,
  Mail,
  CheckSquare,
};

export function ToolsPreview() {
  const { ref, inView } = useInView<HTMLDivElement>({ threshold: 0.1 });
  const featured = TOOLS.slice(0, 8);

  return (
    <section
      ref={ref}
      className="relative py-24 lg:py-32 border-t border-foreground/10"
    >
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
        <div className="mb-16">
          <span
            className={cn(
              "inline-flex items-center gap-3 text-sm font-mono text-muted-foreground mb-6 transition-all duration-700",
              inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            )}
          >
            <span className="w-8 h-px bg-foreground/30" />
            Built-in tools & skills
          </span>
          <h2
            className={cn(
              "text-4xl lg:text-6xl font-display tracking-tight transition-all duration-700 delay-100",
              inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            )}
          >
            AI yang bisa{" "}
            <span className="text-stroke">bertindak</span>, bukan cuma jawab.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {featured.map((tool, i) => {
            const Icon = iconMap[tool.icon] || Search;
            return (
              <div
                key={tool.id}
                className={cn(
                  "p-6 border border-foreground/10 rounded-xl transition-all duration-500 hover:border-foreground/30 hover:bg-foreground/[0.02]",
                  inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
                )}
                style={{ transitionDelay: `${i * 50}ms` }}
              >
                <div className="w-10 h-10 border border-foreground/10 rounded-lg flex items-center justify-center mb-4">
                  <Icon className="w-5 h-5" />
                </div>
                <h3 className="font-medium mb-2">{tool.name}</h3>
                <p className="text-sm text-muted-foreground line-clamp-2">
                  {tool.description}
                </p>
              </div>
            );
          })}
        </div>

        <div className="mt-12 text-center">
          <Link
            href="/tools"
            className="inline-flex items-center gap-2 text-sm font-medium hover:underline underline-offset-4"
          >
            Lihat semua {TOOLS.length} tools
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
