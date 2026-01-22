import Hero from "./components/Hero";
import Services from "./components/Services";
import Vision from "./components/Vision";
import FloatingCTA from "./components/FloatingCTA";
import PortfolioShowcase from "./components/PortfolioShowcase";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-between">
      <Hero />
      <Services />
      <PortfolioShowcase />
      <Vision />
      <FloatingCTA />
      {/* Additional sections will be added here */}
    </main>
  );
}
