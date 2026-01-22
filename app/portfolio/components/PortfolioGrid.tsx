'use client';

import { motion } from 'framer-motion';
import { ArrowUpRight, TrendingUp } from 'lucide-react';
import { useState } from 'react';

const categories = ["All", "Web Dev", "Branding", "SEO", "Mobile Apps"];

// Expanded Dummy Data
const projects = [
  {
    id: 1,
    title: "FinTech Dashboard Redesign",
    category: "Web Dev",
    metric: "+150% User Retention",
    color: "from-blue-600 to-cyan-400",
    size: "col-span-12 md:col-span-8 row-span-2"
  },
  {
    id: 2,
    title: "Organic Scale for E-com",
    category: "SEO",
    metric: "3.5x Organic Traffic",
    color: "from-green-500 to-emerald-700",
    size: "col-span-12 md:col-span-4 row-span-1"
  },
  {
    id: 3,
    title: "Luxury Estate Identity",
    category: "Branding",
    metric: "Premium Rebrand",
    color: "from-purple-500 to-pink-500",
    size: "col-span-12 md:col-span-4 row-span-1"
  },
  {
    id: 4,
    title: "HealthCare App",
    category: "Mobile Apps",
    metric: "50k+ Downloads",
    color: "from-red-500 to-orange-500",
    size: "col-span-12 md:col-span-6 row-span-1"
  },
  {
    id: 5,
    title: "SaaS Platform Migration",
    category: "Web Dev",
    metric: "Zero Downtime",
    color: "from-indigo-600 to-blue-800",
    size: "col-span-12 md:col-span-6 row-span-1"
  },
];

export default function PortfolioGrid() {
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredProjects = activeCategory === "All" 
    ? projects 
    : projects.filter(p => p.category === activeCategory);

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        
        {/* Filters */}
        <div className="flex flex-wrap justify-center gap-2 mb-16">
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

        {/* Grid */}
        <div className="grid grid-cols-12 gap-6 auto-rows-[300px]">
           {filteredProjects.map((project, idx) => (
               <motion.div
                 layout
                 key={project.id}
                 initial={{ opacity: 0, scale: 0.95 }}
                 whileInView={{ opacity: 1, scale: 1 }}
                 viewport={{ once: true }}
                 transition={{ duration: 0.5 }}
                 className={`relative group rounded-3xl overflow-hidden cursor-pointer ${project.size} bg-gray-100`}
               >
                  {/* Image Placeholder */}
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
      </div>
    </section>
  );
}
