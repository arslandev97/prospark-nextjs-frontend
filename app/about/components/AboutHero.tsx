'use client';

import { motion } from 'framer-motion';

export default function AboutHero() {
  return (
    <section className="relative pt-32 pb-20 bg-white overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-secondary/5 rounded-full blur-3xl opacity-50 translate-x-1/2 -translate-y-1/2" />
      
      <div className="container mx-auto px-4 md:px-6 relative z-10 text-center">
        <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="max-w-4xl mx-auto space-y-6"
        >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-blue-50 text-secondary font-medium text-sm">
                About Prospark
            </div>
            
            <h1 className="text-5xl md:text-7xl font-heading font-bold text-navy leading-tight">
                Empowering Brands to <br/>
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">Break Boundaries.</span>
            </h1>

            <p className="text-lg md:text-xl text-gray-600 font-body leading-relaxed max-w-2xl mx-auto">
                We are a team of digital architects, strategists, and creators. We don't just build websites; we build the engines that power your future growth.
            </p>
        </motion.div>
      </div>
    </section>
  );
}
