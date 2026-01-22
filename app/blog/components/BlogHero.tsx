'use client';

import { motion } from 'framer-motion';

export default function BlogHero() {
  return (
    <section className="relative pt-32 pb-20 bg-gray-50 overflow-hidden">
      <div className="container mx-auto px-4 md:px-6 relative z-10 text-center">
        <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-3xl mx-auto space-y-6"
        >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white border border-gray-200 text-secondary font-medium text-sm shadow-sm">
                <span className="w-2 h-2 rounded-full bg-secondary" />
                Latest Insights & Trends
            </div>
            
            <h1 className="text-5xl md:text-6xl font-heading font-bold text-navy leading-tight">
                Fuel Your Growth with <br/>
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">Expert Knowledge.</span>
            </h1>

            <p className="text-lg text-gray-600 font-body leading-relaxed max-w-2xl mx-auto">
                Discover actionable strategies, tech deep dives, and marketing trends that help you stay ahead of the curve.
            </p>
        </motion.div>
      </div>
    </section>
  );
}
