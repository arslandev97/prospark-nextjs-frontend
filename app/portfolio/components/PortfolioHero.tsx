'use client';

import { motion } from 'framer-motion';

export default function PortfolioHero() {
  return (
    <section className="relative pt-32 pb-20 bg-navy overflow-hidden">
      {/* Background Gradients (Dark Mode style for contrast) */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-secondary/10 rounded-full blur-3xl opacity-60 translate-x-1/3 -translate-y-1/4 animate-pulse" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-primary/10 rounded-full blur-3xl opacity-40 -translate-x-1/2 translate-y-1/2" />

      <div className="container mx-auto px-4 md:px-6 relative z-10 text-center text-white">
        <motion.div
           initial={{ opacity: 0, y: 20 }}
           animate={{ opacity: 1, y: 0 }}
           transition={{ duration: 0.6 }}
           className="max-w-3xl mx-auto space-y-6"
        >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-gray-300 font-medium text-sm backdrop-blur-sm">
                <span className="w-2 h-2 rounded-full bg-primary" />
                Proven Results, Not Just Promises
            </div>
            
            <h1 className="text-5xl md:text-6xl font-heading font-bold leading-tight">
                Our Work Speaks for <br/>
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">Itself.</span>
            </h1>

            <p className="text-lg text-gray-400 font-body leading-relaxed max-w-2xl mx-auto">
                Explore how we've helped ambitious brands transform their digital presence and achieve record-breaking growth metrics.
            </p>
        </motion.div>
      </div>
    </section>
  );
}
