import { CtaFooterSection } from "@/components/CtaFooterSection";
import { Header } from "@/components/Header";
import { HeroSection } from "@/components/HeroSection";
import { PartnersStatsSection } from "@/components/PartnersStatsSection";
import { ProcessLegalSection } from "@/components/ProcessLegalSection";
import { ProjectsSection } from "@/components/ProjectsSection";
import { ServicesSection } from "@/components/ServicesSection";
import { WorkshopSection } from "@/components/WorkshopSection";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <Header />
      <main className="flex-1 pb-20 md:pb-0">
        <HeroSection />
        <PartnersStatsSection />
        <ServicesSection />
        <ProjectsSection />
        <WorkshopSection />
        <ProcessLegalSection />
        <CtaFooterSection />
      </main>
    </div>
  );
}
