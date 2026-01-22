'use client';

import { motion } from 'framer-motion';

export default function ServicesHero() {
  return (
    <section className="relative pt-32 pb-20 bg-white overflow-hidden">
      {/* Background Gradients */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-secondary/5 rounded-full blur-3xl opacity-60 translate-x-1/3 -translate-y-1/4" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-primary/5 rounded-full blur-3xl opacity-40 -translate-x-1/2 translate-y-1/2" />

      <div className="container mx-auto px-4 md:px-6 relative z-10 text-center">
        <motion.div
           initial={{ opacity: 0, y: 20 }}
           animate={{ opacity: 1, y: 0 }}
           transition={{ duration: 0.6 }}
           className="max-w-3xl mx-auto space-y-6"
        >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gray-50 border border-gray-200 text-gray-500 font-medium text-sm">
                <span className="w-2 h-2 rounded-full bg-primary" />
                End-to-End Digital Solutions
            </div>
            
            <h1 className="text-5xl md:text-6xl font-heading font-bold text-navy leading-tight">
                Everything You Need to <br/>
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">Dominate Your Market</span>
            </h1>

            <p className="text-lg text-gray-600 font-body leading-relaxed">
                We don't just "do marketing" or "build websites." We build entire digital ecosystems designed to capture leads, build trust, and close sales at scale.
            </p>
        </motion.div>
      </div>
    </section>
  );
}
