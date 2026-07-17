"use client";

import { useInView } from "@/hooks/use-in-view";
import { cn } from "@/lib/utils";

const stats = [
  { value: "15", label: "Model AI tersedia" },
  { value: "12+", label: "Tools & skills" },
  { value: "Native", label: "Specs dari official docs" },
  { value: "BYO", label: "API key — kamu yang kontrol" },
];

export function StatsSection() {
  const { ref, inView } = useInView<HTMLDivElement>({ threshold: 0.1 });

  return (
    <section
      ref={ref}
      className="relative py-20 lg:py-28 border-y border-foreground/10"
    >
      <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, i) => (
            <div
              key={stat.label}
              className={cn(
                "text-center transition-all duration-700",
                inView ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
              )}
              style={{ transitionDelay: `${i * 100}ms` }}
            >
              <div className="text-5xl lg:text-7xl font-display tracking-tight mb-2">
                {stat.value}
              </div>
              <div className="text-sm text-muted-foreground font-mono">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
