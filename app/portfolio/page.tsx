import PortfolioHero from "./components/PortfolioHero";
import PortfolioGrid from "./components/PortfolioGrid";
import FloatingCTA from "@/app/(home)/components/FloatingCTA";

// Shared Vision Component logic: 
// Since we want to keep "component per page", ideally we'd duplicate or import. 
// Importing from (home) is acceptable as it's a "Shared" conceptual component, 
// even if physically in (home) folder currently. 
// Future refactor could move it to `components/shared/Vision.tsx`.
import Vision from "@/app/(home)/components/Vision"; 

export default function PortfolioPage() {
  return (
    <main className="min-h-screen bg-white">
      <PortfolioHero />
      <PortfolioGrid />
      <Vision />
      <FloatingCTA />
    </main>
  );
}
