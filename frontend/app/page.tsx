import WildHero from "@/components/WildHero";
import JourneySection from "@/components/home/JourneySection";
import ExpeditionsSection from "@/components/home/ExpeditionsSection";
import PublicationsSection from "@/components/home/PublicationsSection";
import FieldNotesSection from "@/components/home/FieldNotesSection";

export default function Home() {
  return (
    <main className="flex flex-col min-h-screen bg-ink selection:bg-gold selection:text-ink overflow-x-hidden">
      <WildHero />
      <JourneySection />
      <ExpeditionsSection />
      <FieldNotesSection />
      <PublicationsSection />
    </main>
  );
}
