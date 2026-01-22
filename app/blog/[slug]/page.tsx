import BlogPostHeader from "./components/BlogPostHeader";
import BlogPostContent from "./components/BlogPostContent";
import FloatingCTA from "@/app/(home)/components/FloatingCTA";
import { notFound } from "next/navigation";

// Mock Data Dictionary
const posts: Record<string, { title: string; category: string; date: string; author: string; readTime: string }> = {
  "future-of-seo": {
    title: "The Future of SEO: Why AI Content Isn't Enough",
    category: "SEO Analysis",
    date: "Oct 24, 2025",
    author: "Arslan Mughal",
    readTime: "5 min read"
  },
  "nextjs-vs-laravel": {
    title: "Next.js 14 vs Laravel: Choosing the Right Stack",
    category: "Development",
    date: "Oct 18, 2025",
    author: "David Chen",
    readTime: "8 min read"
  },
  "branding-mistakes": {
    title: "5 Branding Mistakes That Kill Conversion Rates",
    category: "Branding",
    date: "Oct 10, 2025",
    author: "Sarah Jenkins",
    readTime: "6 min read"
  }
};

export default async function BlogDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = posts[slug];

  if (!post) {
     // For demo purposes, if slug doesn't match, we can just show the first one or 404
     // return notFound(); 
  }

  // Fallback for missing slugs in this demo
  const displayPost = post || posts["future-of-seo"]; 

  return (
    <main className="min-h-screen bg-white">
      <BlogPostHeader 
        title={displayPost.title}
        category={displayPost.category}
        date={displayPost.date}
        author={displayPost.author}
        readTime={displayPost.readTime}
      />
      <div className="container mx-auto px-4 md:px-6">
         {/* Featured Image Placeholder */}
         <div className="w-full h-[400px] md:h-[500px] bg-gray-200 rounded-3xl overflow-hidden mb-12 relative max-w-5xl mx-auto">
             <div className="absolute inset-0 bg-gradient-to-tr from-navy/20 to-transparent" />
         </div>
      </div>
      <BlogPostContent />
      <FloatingCTA />
    </main>
  );
}

// Generate static params for static export
export async function generateStaticParams() {
   return Object.keys(posts).map((slug) => ({
      slug
   }));
}
