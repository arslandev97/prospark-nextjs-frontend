import ServicesHero from "./components/ServicesHero";
import ServicesList from "./components/ServicesList";
import Vision from "@/app/(home)/components/Vision"; // Reusing Vision component for trust
import FloatingCTA from "@/app/(home)/components/FloatingCTA";

export default function ServicesPage() {
  return (
    <main className="min-h-screen bg-white">
      <ServicesHero />
      <ServicesList />
      <Vision />
      <FloatingCTA />
    </main>
  );
}
