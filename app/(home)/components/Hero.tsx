'use client';

import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import Link from 'next/link';

export default function Hero() {
  return (
    <section className="relative w-full min-h-screen flex items-center justify-center bg-white overflow-hidden">
      {/* Background Decor (Organic Shapes) */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-secondary/10 rounded-full blur-3xl opacity-50 translate-x-1/3 -translate-y-1/3 animate-pulse" />
      <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-primary/5 rounded-full blur-3xl opacity-40 -translate-x-1/2 translate-y-1/2" />

      <div className="container mx-auto px-4 md:px-6 relative z-10 grid lg:grid-cols-2 gap-12 items-center">
        
        {/* Text Content */}
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="space-y-6 max-w-2xl"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-secondary/5 border border-secondary/10 text-secondary font-medium text-sm">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-secondary opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-secondary"></span>
            </span>
            Top Rated Agency on Upwork & Fiverr
          </div>

          <h1 className="text-5xl md:text-6xl lg:text-7xl font-heading font-bold text-navy leading-[1.1]">
            We Are Your <br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">Growth Partner</span>
          </h1>

          <p className="text-lg md:text-xl text-gray-600 font-body max-w-lg leading-relaxed">
            Stop relying on generic templates. We build high-conversion digital experiences that scale your brand from startup to enterprise.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 pt-4">
            <Link 
              href="/contact"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-primary text-white font-medium rounded-xl hover:bg-orange-600 transition-all shadow-lg shadow-primary/20 group"
            >
              Get Free Consultation
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link 
              href="/portfolio"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white text-navy border border-gray-200 font-medium rounded-xl hover:bg-gray-50 transition-all"
            >
              View Case Studies
            </Link>
          </div>

          <div className="pt-8 flex items-center gap-8 text-sm text-gray-500 font-medium">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-secondary" />
              <span>Enterprise Quality</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-secondary" />
              <span>SEO First Approach</span>
            </div>
          </div>
        </motion.div>

        {/* Visual Content (Placeholders for now, or Abstract 3D) */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative lg:h-[600px] flex items-center justify-center"
        >
            {/* Abstract Composition */}
            <div className="relative w-full aspect-square max-w-[500px]">
                <div className="absolute inset-0 bg-gradient-to-tr from-secondary/20 to-primary/20 rounded-[2rem] rotate-3 backdrop-blur-sm" />
                <div className="absolute inset-0 bg-white border border-gray-100 rounded-[2rem] -rotate-3 shadow-2xl overflow-hidden flex items-center justify-center group">
                     {/* Placeholder for "Showcase Image" */}
                     <span className="text-gray-300 font-heading text-4xl font-bold opacity-30 group-hover:scale-110 transition-transform duration-700">
                        Prospark <br/> Excellence
                     </span>
                     {/* Floating UI Elements as decoration */}
                     <motion.div 
                        animate={{ y: [0, -10, 0] }}
                        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                        className="absolute top-12 -right-6 bg-white p-4 rounded-xl shadow-xl border border-gray-100"
                     >
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center text-green-600">
                                <span className="font-bold text-xs uppercase">ROI</span>
                            </div>
                            <div>
                                <div className="text-xs text-gray-400">Monthly Growth</div>
                                <div className="text-lg font-bold text-navy">+150%</div>
                            </div>
                        </div>
                     </motion.div>

                     <motion.div 
                        animate={{ y: [0, 10, 0] }}
                        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                        className="absolute bottom-12 -left-6 bg-navy text-white p-4 rounded-xl shadow-xl"
                     >
                        <div className="flex items-center gap-3">
                             <div className="text-yellow-400">★★★★★</div>
                             <div className="font-bold">5.0/5.0</div>
                        </div>
                        <div className="text-xs text-gray-300 mt-1">From 50+ Clients</div>
                     </motion.div>
                </div>
            </div>
        </motion.div>

      </div>
    </section>
  );
}
