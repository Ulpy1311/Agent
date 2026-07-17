export const SITE = {
  name: "Optimus",
  tagline: "AI Playground",
  description:
    "Try out 15 leading AI models in one beautiful interface. Real specs, real performance data — no API provider in the middle.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://optimus.example.com",
  copyright: (year = new Date().getFullYear()) =>
    `${year} Optimus. Playground demo.`,
} as const;

export type NavLink = { name: string; href: string };
export type SocialLink = { name: string; href: string };
export type FooterLink = NavLink & { badge?: string };

export const NAV_LINKS: readonly NavLink[] = [
  { name: "Models", href: "/models" },
  { name: "Chat", href: "/chat" },
  { name: "Tools", href: "/tools" },
  { name: "About", href: "/about" },
] as const;

export const FOOTER_GROUPS: Readonly<Record<string, readonly FooterLink[]>> = {
  Explore: [
    { name: "All Models", href: "/models" },
    { name: "Chat Playground", href: "/chat" },
    { name: "Tools & Skills", href: "/tools" },
    { name: "About", href: "/about" },
  ],
  Resources: [
    { name: "GitHub", href: "https://github.com" },
    { name: "Documentation", href: "https://github.com" },
  ],
} as const;

export const SOCIAL_LINKS: readonly SocialLink[] = [
  { name: "GitHub", href: "https://github.com" },
  { name: "Instagram", href: "https://www.instagram.com/youbpyy/" },
  { name: "Discord", href: "https://discord.gg/wKtEdGcZa9" },
] as const;
