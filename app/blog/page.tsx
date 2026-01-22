import BlogHero from "./components/BlogHero";
import BlogGrid from "./components/BlogGrid";
import FloatingCTA from "@/app/(home)/components/FloatingCTA";

export default function BlogPage() {
  return (
    <main className="min-h-screen bg-white">
      <BlogHero />
      <BlogGrid />
      <FloatingCTA />
    </main>
  );
}
