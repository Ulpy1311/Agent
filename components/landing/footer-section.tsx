"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { AnimatedWave } from "./animated-wave";
import { FOOTER_GROUPS, SITE, SOCIAL_LINKS } from "@/lib/config";

export function FooterSection() {
  return (
    <footer className="relative border-t border-foreground/10">
      <div className="absolute inset-0 h-64 opacity-20 pointer-events-none overflow-hidden" aria-hidden="true">
        <AnimatedWave />
      </div>

      <div className="relative z-10 max-w-[1400px] mx-auto px-6 lg:px-12">
        <div className="py-16 lg:py-24">
          <div className="grid grid-cols-2 md:grid-cols-6 gap-12 lg:gap-8">
            {/* Brand Column */}
            <div className="col-span-2">
              <Link href="/" className="inline-flex items-center gap-2 mb-6" aria-label={`${SITE.name} home`}>
                <span className="text-2xl font-display">{SITE.name}</span>
                <span className="text-xs text-muted-foreground font-mono" aria-hidden="true">™</span>
              </Link>

              <p className="text-muted-foreground leading-relaxed mb-8 max-w-xs">
                {SITE.description}
              </p>

              <nav aria-label="Social links" className="flex gap-6">
                {SOCIAL_LINKS.map((link) => (
                  <a
                    key={link.name}
                    href={link.href}
                    target={link.href.startsWith("http") ? "_blank" : undefined}
                    rel={link.href.startsWith("http") ? "noopener noreferrer" : undefined}
                    className="text-sm text-muted-foreground hover:text-foreground transition-colors flex items-center gap-1 group"
                  >
                    {link.name}
                    <ArrowUpRight className="w-3 h-3 opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 transition-all" aria-hidden="true" />
                  </a>
                ))}
              </nav>
            </div>

            {/* Link Columns */}
            <nav aria-label="Footer" className="contents">
              {Object.entries(FOOTER_GROUPS).map(([title, links]) => (
                <div key={title}>
                  <h2 className="text-sm font-medium mb-6">{title}</h2>
                  <ul className="space-y-4">
                    {links.map((link) => (
                      <li key={link.name}>
                        {link.href.startsWith("http") ? (
                          <a
                            href={link.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-sm text-muted-foreground hover:text-foreground transition-colors inline-flex items-center gap-2"
                          >
                            {link.name}
                            {"badge" in link && link.badge && (
                              <span className="text-xs px-2 py-0.5 bg-foreground text-background rounded-full">
                                {link.badge}
                              </span>
                            )}
                          </a>
                        ) : (
                          <Link
                            href={link.href}
                            className="text-sm text-muted-foreground hover:text-foreground transition-colors inline-flex items-center gap-2"
                          >
                            {link.name}
                            {"badge" in link && link.badge && (
                              <span className="text-xs px-2 py-0.5 bg-foreground text-background rounded-full">
                                {link.badge}
                              </span>
                            )}
                          </Link>
                        )}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </nav>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="py-8 border-t border-foreground/10 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-muted-foreground">
            {SITE.copyright()}
          </p>
        </div>
      </div>
    </footer>
  );
}
