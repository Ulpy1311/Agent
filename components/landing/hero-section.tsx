"use client";

import { useEffect, useState, useRef } from "react";
import { Button } from "@/components/ui/button";
import { ArrowRight, MessageSquare, Sparkles } from "lucide-react";
import Link from "next/link";
import { AnimatedSphere } from "./animated-sphere";
import { useInView } from "@/hooks/use-in-view";
import { SITE } from "@/lib/config";
import { MODELS, type Model } from "@/lib/models";

const featuredModels = (["grok-4.5", "kimi-k3", "minimax-m3", "deepseek-v4-pro"] as const)
  .map((id) => MODELS.find((m) => m.id === id))
  .filter((m): m is Model => Boolean(m));

export function HeroSection() {
  const { ref, inView } = useInView<HTMLDivElement>({ threshold: 0.1 });
  const [hasEntered, setHasEntered] = useState(false);
  const [activeModel, setActiveModel] = useState(0);
  const [isVisible, setIsVisible] = useState(true);
  const visibilityRef = useRef(true);

  useEffect(() => {
    if (inView) {
      const id = setTimeout(() => setHasEntered(true), 0);
      return () => clearTimeout(id);
    }
  }, [inView]);

  useEffect(() => {
    if (!inView) return;

    const handleVisibility = () => {
      visibilityRef.current = !document.hidden;
      setIsVisible(!document.hidden);
    };
    handleVisibility();
    document.addEventListener("visibilitychange", handleVisibility);

    const interval = setInterval(() => {
      if (visibilityRef.current) {
        setActiveModel((prev) => (prev + 1) % featuredModels.length);
      }
    }, 2500);

    return () => {
      clearInterval(interval);
      document.removeEventListener("visibilitychange", handleVisibility);
    };
  }, [inView]);

  const currentModel = featuredModels[activeModel];

  return (
    <section
      ref={ref}
      className="relative min-h-screen flex flex-col justify-center overflow-hidden pt-32"
    >
      <div className="absolute right-0 top-1/2 -translate-y-1/2 w-[600px] h-[600px] lg:w-[800px] lg:h-[800px] opacity-30 pointer-events-none" aria-hidden="true">
        <AnimatedSphere />
      </div>

      <div className="absolute inset-0 overflow-hidden pointer-events-none opacity-30" aria-hidden="true">
        {[...Array(8)].map((_, i) => (
          <div
            key={`h-${i}`}
            className="absolute h-px bg-foreground/10"
            style={{ top: `${12.5 * (i + 1)}%`, left: 0, right: 0 }}
          />
        ))}
        {[...Array(12)].map((_, i) => (
          <div
            key={`v-${i}`}
            className="absolute w-px bg-foreground/10"
            style={{ left: `${8.33 * (i + 1)}%`, top: 0, bottom: 0 }}
          />
        ))}
      </div>

      <div className="relative z-10 max-w-[1400px] mx-auto px-6 lg:px-12 py-20">
        <div
          className={`mb-8 transition-all duration-700 ${
            hasEntered ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          }`}
        >
          <span className="inline-flex items-center gap-3 text-sm font-mono text-muted-foreground">
            <span className="w-8 h-px bg-foreground/30" aria-hidden="true" />
            Playground demo · {MODELS.length} model AI · BYO API key
          </span>
        </div>

        <div className="mb-12">
          <h1
            className={`text-[clamp(3rem,12vw,10rem)] font-display leading-[0.9] tracking-tight transition-all duration-1000 ${
              hasEntered ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
            }`}
          >
            <span className="block">Bandingkan</span>
            <span className="block">
              <span className="relative inline-block">
                {isVisible && (
                  <span key={activeModel} className="inline-flex text-stroke" aria-hidden="true">
                    {currentModel?.name.split("").map((char, i) => (
                      <span
                        key={`${activeModel}-${i}`}
                        className="inline-block animate-char-in"
                        style={{ animationDelay: `${i * 30}ms` }}
                      >
                        {char}
                      </span>
                    ))}
                  </span>
                )}
                <span className="sr-only">{currentModel?.name}</span>
                <span className="absolute -bottom-2 left-0 right-0 h-3 bg-foreground/10" aria-hidden="true" />
              </span>
            </span>
            <span className="block text-stroke">dengan yang lain.</span>
          </h1>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-24 items-end mb-16">
          <p
            className={`text-xl lg:text-2xl text-muted-foreground leading-relaxed max-w-xl transition-all duration-700 delay-200 ${
              hasEntered ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            }`}
          >
            {SITE.description} Real specs langsung dari official docs masing-masing
            provider — context window, max output, dan pricing.
          </p>

          <div
            className={`flex flex-col sm:flex-row items-start gap-4 transition-all duration-700 delay-300 ${
              hasEntered ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            }`}
          >
            <Button
              asChild
              size="lg"
              className="bg-foreground hover:bg-foreground/90 text-background px-8 h-14 text-base rounded-full group"
            >
              <Link href="/chat">
                <MessageSquare className="w-4 h-4 mr-2" aria-hidden="true" />
                Buka Chat
                <ArrowRight className="w-4 h-4 ml-2 transition-transform group-hover:translate-x-1" aria-hidden="true" />
              </Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="h-14 px-8 text-base rounded-full border-foreground/20 hover:bg-foreground/5"
            >
              <Link href="/models">
                <Sparkles className="w-4 h-4 mr-2" aria-hidden="true" />
                Lihat Semua Model
              </Link>
            </Button>
          </div>
        </div>

        <div
          className={`grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl transition-all duration-700 delay-500 ${
            hasEntered ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
          }`}
        >
          {featuredModels.map((model, i) => (
            <Link
              key={model.id}
              href={`/models/${model.id}`}
              onMouseEnter={() => setActiveModel(i)}
              onFocus={() => setActiveModel(i)}
              className={`text-left p-4 border rounded-xl transition-colors ${
                activeModel === i
                  ? "border-foreground bg-foreground/5"
                  : "border-foreground/10 hover:border-foreground/30"
              }`}
            >
              <div className="text-xs font-mono text-muted-foreground mb-1 uppercase">
                {model.provider}
              </div>
              <div className="font-medium text-sm">{model.name}</div>
              <div className="text-xs text-muted-foreground mt-1 font-mono">
                {model.contextWindow}
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
