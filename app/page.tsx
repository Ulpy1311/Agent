import { HeroSection } from "@/components/landing/hero-section";
import { ModelShowcase } from "@/components/landing/model-showcase";
import { ChatPreview } from "@/components/landing/chat-preview";
import { ToolsPreview } from "@/components/landing/tools-preview";
import { StatsSection } from "@/components/landing/stats-section";
import { CtaSection } from "@/components/landing/cta-section";
import { FooterSection } from "@/components/landing/footer-section";
import { Navigation } from "@/components/landing/navigation";

export default function Home() {
  return (
    <main className="relative min-h-screen overflow-x-hidden noise-overlay">
      <Navigation />
      <HeroSection />
      <ModelShowcase />
      <StatsSection />
      <ChatPreview />
      <ToolsPreview />
      <CtaSection />
      <FooterSection />
    </main>
  );
}
