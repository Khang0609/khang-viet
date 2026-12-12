import { Header } from "@/components/Header";
import { HeroSection } from "@/components/HeroSection";
import { PartnersStatsSection } from "@/components/PartnersStatsSection";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <Header />
      <main className="flex-1 pb-20 md:pb-0">
        <HeroSection />
        <PartnersStatsSection />
      </main>
    </div>
  );
}
