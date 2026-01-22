'use client';

import { motion } from 'framer-motion';
import { ArrowUpRight, TrendingUp } from 'lucide-react';
import Image from 'next/image';
import { useState } from 'react';

// Dummy Data (To be replaced by API)
const categories = ["All", "Web Dev", "Branding", "SEO"];

const projects = [
  {
    id: 1,
    title: "FinTech Dashboard Redesign",
    category: "Web Dev",
    image: "/portfolio/fintech.jpg", // Placeholder
    metric: "+150% User Retention",
    color: "from-blue-600 to-cyan-400",
    size: "col-span-12 md:col-span-8 row-span-2"
  },
  {
    id: 2,
    title: "Organic Scale for E-com",
    category: "SEO",
    image: "/portfolio/seo.jpg",
    metric: "3.5x Organic Traffic",
    color: "from-green-500 to-emerald-700",
    size: "col-span-12 md:col-span-4 row-span-1"
  },
  {
    id: 3,
    title: "Luxury Estate Identity",
    category: "Branding",
    image: "/portfolio/brand.jpg",
    metric: "Premium Rebrand",
    color: "from-purple-500 to-pink-500",
    size: "col-span-12 md:col-span-4 row-span-1"
  },
];

export default function PortfolioShowcase() {
  const [activeCategory, setActiveCategory] = useState("All");

  return (
    <section className="py-24 bg-white relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-0 left-0 w-full h-[500px] bg-gray-50 -skew-y-3 z-0" />

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-end gap-8 mb-16">
          <div className="max-w-2xl">
            <h2 className="text-secondary font-medium tracking-wide uppercase mb-2">Our Case Studies</h2>
            <h3 className="text-4xl md:text-5xl font-heading font-bold text-navy">
                Built for <span className="text-primary">Impact.</span> <br/>
                Designed to Scales.
            </h3>
          </div>
          
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
                <button
                    key={cat}
                    onClick={() => setActiveCategory(cat)}
                    className={`px-6 py-2 rounded-full text-sm font-medium transition-all duration-300 border ${
                        activeCategory === cat 
                        ? 'bg-navy text-white border-navy' 
                        : 'bg-white text-gray-500 border-gray-200 hover:border-primary hover:text-primary'
                    }`}
                >
                    {cat}
                </button>
            ))}
          </div>
        </div>

        {/* Masonry Grid */}
        <div className="grid grid-cols-12 gap-6 auto-rows-[300px]">
           {projects.map((project, idx) => (
               <motion.div
                 key={project.id}
                 initial={{ opacity: 0, scale: 0.95 }}
                 whileInView={{ opacity: 1, scale: 1 }}
                 viewport={{ once: true }}
                 transition={{ duration: 0.5, delay: idx * 0.1 }}
                 className={`relative group rounded-3xl overflow-hidden cursor-pointer ${project.size} bg-gray-100`}
               >
                  {/* Image Placeholder (Gradient for now) */}
                  <div className={`absolute inset-0 bg-gradient-to-br ${project.color} opacity-80 group-hover:scale-105 transition-transform duration-700`} />
                  
                  {/* Content Overlay */}
                  <div className="absolute inset-0 p-8 flex flex-col justify-between text-white">
                      <div className="flex justify-between items-start">
                          <span className="px-3 py-1 bg-white/20 backdrop-blur-md rounded-full text-xs font-bold uppercase tracking-wider border border-white/10">
                              {project.category}
                          </span>
                          <div className="w-10 h-10 rounded-full bg-white text-navy flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 transform translate-y-4 group-hover:translate-y-0">
                              <ArrowUpRight className="w-5 h-5" />
                          </div>
                      </div>

                      <div>
                          <div className="inline-flex items-center gap-2 mb-3 text-white/90 font-medium">
                              <TrendingUp className="w-4 h-4" />
                              {project.metric}
                          </div>
                          <h3 className="text-3xl font-heading font-bold leading-tight group-hover:underline decoration-2 underline-offset-4">
                              {project.title}
                          </h3>
                      </div>
                  </div>
               </motion.div>
           ))} 
        </div>

        <div className="mt-12 text-center">
            <button className="px-8 py-4 bg-white border border-gray-200 hover:bg-gray-50 text-navy font-semibold rounded-xl transition-colors shadow-sm">
                View All Case Studies
            </button>
        </div>

      </div>
    </section>
  );
}
