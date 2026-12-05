import { ArchitectureSection } from "./overview-components/ArchitectureSection";
import { ColorPaletteSection } from "./overview-components/ColorPaletteSection";
import { DashboardPreview } from "./overview-components/DashboardPreview";
import { FeatureGridSection } from "./overview-components/FeatureGridSection";
import { FooterCTA } from "./overview-components/FooterCTA";
import { HeroSection } from "./overview-components/HeroSection";
import { PrinciplesSection } from "./overview-components/PrinciplesSection";
import { TragediesSection } from "./overview-components/TragediesSection";

export default function OverviewSection() {
  return (
    <div className="w-full min-h-screen bg-neutral-50 dark:bg-neutral-950 selection:bg-primary-600/20 dark:selection:bg-primary-400/25">
      <div className="w-full max-w-4xl mx-auto px-6 pt-32 pb-24 space-y-24 font-sans overflow-x-hidden">
        <HeroSection />

        <TragediesSection />

        <div className="h-1.5 w-full bg-neutral-900 dark:bg-neutral-100" />
        <ArchitectureSection />

        <div className="h-1.5 w-full bg-neutral-900 dark:bg-neutral-100" />
        <PrinciplesSection />

        <div className="h-1.5 w-full bg-neutral-900 dark:bg-neutral-100" />
        <DashboardPreview />

        <div className="h-1.5 w-full bg-neutral-900 dark:bg-neutral-100" />
        <FeatureGridSection />

        <div className="h-1.5 w-full bg-neutral-900 dark:bg-neutral-100" />
        <ColorPaletteSection />

        <div className="h-1.5 w-full bg-neutral-900 dark:bg-neutral-100" />
        <FooterCTA />
      </div>
    </div>
  );
}
