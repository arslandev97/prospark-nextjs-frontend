import AboutHero from "./components/AboutHero";
import StorySection from "./components/StorySection";
import TeamSection from "./components/TeamSection";
import Vision from "@/app/(home)/components/Vision";
import FloatingCTA from "@/app/(home)/components/FloatingCTA";

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-white">
      <AboutHero />
      <StorySection />
      <TeamSection />
      <Vision /> {/* Reusing Vision for consistency */}
      <FloatingCTA />
    </main>
  );
}
