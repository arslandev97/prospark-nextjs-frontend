'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { ArrowUpRight, Calendar, User } from 'lucide-react';

const articles = [
  {
    id: 1,
    title: "The Future of SEO: Why AI Content Isn't Enough",
    category: "SEO",
    excerpt: "Google's latest updates prioritize human experience. Here's how to blend AI efficiency with authentic storytelling.",
    author: "Arslan Mughal",
    date: "Oct 24, 2025",
    image: "bg-blue-100", // Placeholder color
    slug: "future-of-seo"
  },
  {
    id: 2,
    title: "Next.js 14 vs Laravel: Choosing the Right Stack",
    category: "Development",
    excerpt: "A comprehensive guide for CTOs and founders on selecting the best technology for scalability.",
    author: "David Chen",
    date: "Oct 18, 2025",
    image: "bg-orange-100",
    slug: "nextjs-vs-laravel"
  },
  {
    id: 3,
    title: "5 Branding Mistakes That Kill Conversion Rates",
    category: "Branding",
    excerpt: "Your logo looks great, but does it sell? Learn the psychology behind high-converting brand identities.",
    author: "Sarah Jenkins",
    date: "Oct 10, 2025",
    image: "bg-purple-100",
    slug: "branding-mistakes"
  },
  {
    id: 4,
    title: "Maximizing ROI with Programmatic Advertising",
    category: "Marketing",
    excerpt: "Stop guessing. Use data-driven programmatic ads to target your ideal customer with surgical precision.",
    author: "Sarah Jenkins",
    date: "Sep 28, 2025",
    image: "bg-green-100",
    slug: "programmatic-ads"
  },
];

export default function BlogGrid() {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {articles.map((article, idx) => (
                <motion.article 
                    key={idx}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: idx * 0.1 }}
                    className="group flex flex-col h-full bg-white border border-gray-100 rounded-3xl overflow-hidden hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
                >
                    {/* Image Placeholder */}
                    <Link href={`/blog/${article.slug}`} className={`h-64 w-full ${article.image} relative overflow-hidden`}>
                        <div className="absolute inset-0 bg-gray-200/50 group-hover:scale-105 transition-transform duration-500" />
                        <div className="absolute top-4 left-4 bg-white/90 backdrop-blur px-3 py-1 rounded-full text-xs font-bold text-navy uppercase tracking-wider">
                            {article.category}
                        </div>
                    </Link>
                    
                    <div className="p-8 flex flex-col flex-grow">
                        <div className="flex items-center gap-4 text-xs text-gray-400 mb-4 font-medium">
                            <span className="flex items-center gap-1"><Calendar className="w-3 h-3" /> {article.date}</span>
                            <span className="flex items-center gap-1"><User className="w-3 h-3" /> {article.author}</span>
                        </div>
                        
                        <h3 className="text-2xl font-heading font-bold text-navy mb-4 leading-tight group-hover:text-primary transition-colors">
                            <Link href={`/blog/${article.slug}`}>
                                {article.title}
                            </Link>
                        </h3>
                        
                        <p className="text-gray-600 mb-6 line-clamp-3 leading-relaxed flex-grow">
                            {article.excerpt}
                        </p>
                        
                        <Link 
                            href={`/blog/${article.slug}`}
                            className="inline-flex items-center gap-2 text-navy font-semibold hover:text-primary transition-colors mt-auto"
                        >
                            Read Article <ArrowUpRight className="w-4 h-4" />
                        </Link>
                    </div>
                </motion.article>
            ))}
        </div>
      </div>
    </section>
  );
}
