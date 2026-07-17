import type { Metadata } from "next";
import { Search, Link as LinkIcon, Calculator, Terminal, Image as ImageIcon, Eye, Code, FileText, GitBranch, Calendar, Mail, CheckSquare, type LucideIcon } from "lucide-react";
import { Navigation } from "@/components/landing/navigation";
import { FooterSection } from "@/components/landing/footer-section";
import { TOOLS, TOOL_CATEGORIES, type ToolCategory } from "@/lib/tools";

export const metadata: Metadata = {
  title: "Tools & Skills",
  description:
    "Explore all built-in tools and skills available in Optimus chat. Web search, code execution, image generation, and more.",
};

const iconMap: Record<string, LucideIcon> = {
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

const categoryOrder: ToolCategory[] = [
  "search",
  "compute",
  "creative",
  "developer",
  "productivity",
];

export default function ToolsPage() {
  return (
    <>
      <Navigation />
      <main className="relative min-h-screen overflow-x-hidden noise-overlay pt-32">
        <div className="max-w-[1400px] mx-auto px-6 lg:px-12 pb-32">
          <div className="mb-16">
            <span className="inline-flex items-center gap-3 text-sm font-mono text-muted-foreground mb-6">
              <span className="w-8 h-px bg-foreground/30" />
              {TOOLS.length} tools & skills
            </span>
            <h1 className="text-5xl lg:text-7xl font-display tracking-tight mb-6">
              AI yang bisa
              <br />
              <span className="text-stroke">bertindak.</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl">
              Lebih dari sekadar Q&A. AI di {`Optimus`} punya akses ke tools
              untuk search, hitung, eksekusi, generate, dan интеграси dengan
              workflow kamu.
            </p>
          </div>

          {categoryOrder.map((cat) => {
            const tools = TOOLS.filter((t) => t.category === cat);
            const meta = TOOL_CATEGORIES[cat];

            return (
              <section key={cat} className="mb-16">
                <div className="mb-8">
                  <h2 className="text-2xl lg:text-3xl font-display mb-2">
                    {meta.label}
                  </h2>
                  <p className="text-sm text-muted-foreground">
                    {meta.description}
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  {tools.map((tool) => {
                    const Icon = iconMap[tool.icon] || Search;
                    return (
                      <div
                        key={tool.id}
                        className="group p-6 border border-foreground/10 rounded-2xl hover:border-foreground/30 transition-all hover:bg-foreground/[0.02]"
                      >
                        <div className="flex items-start gap-4">
                          <div className="w-12 h-12 rounded-xl border border-foreground/10 flex items-center justify-center shrink-0 group-hover:bg-foreground group-hover:text-background transition-colors">
                            <Icon className="w-5 h-5" />
                          </div>
                          <div className="min-w-0 flex-1">
                            <h3 className="font-display text-lg mb-1">
                              {tool.name}
                            </h3>
                            <p className="text-sm text-muted-foreground mb-3 line-clamp-2">
                              {tool.description}
                            </p>
                            <div className="text-xs font-mono text-muted-foreground bg-foreground/[0.03] border border-foreground/10 rounded-md px-2 py-1.5">
                              &ldquo;{tool.example}&rdquo;
                            </div>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </section>
            );
          })}

          <div className="mt-20 p-12 border border-foreground/10 rounded-2xl text-center">
            <h2 className="text-3xl font-display mb-4">
              Tools yang kamu butuh tapi belum ada?
            </h2>
            <p className="text-muted-foreground mb-6 max-w-xl mx-auto">
              Request custom tool untuk workflow spesifik kamu. Tim kami bisa
              integrate API apapun dalam 3-5 hari kerja.
            </p>
            <a
              href="mailto:tools@optimus.ai"
              className="inline-flex items-center gap-2 bg-foreground hover:bg-foreground/90 text-background px-6 h-12 rounded-full font-medium transition-colors"
            >
              Request tool
            </a>
          </div>
        </div>
      </main>
      <FooterSection />
    </>
  );
}
