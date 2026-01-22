'use client';

import { motion } from 'framer-motion';
import { Target, Users, Gem } from 'lucide-react';
import Image from 'next/image';

const stats = [
  { label: 'Client Retention', value: '98%', icon: Users },
  { label: 'ROI Average', value: '300%', icon: Target },
  { label: 'Projects Delivered', value: '500+', icon: Gem },
];

export default function Vision() {
  return (
    <section className="py-24 bg-white overflow-hidden">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          
          {/* Visual Side */}
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
             <div className="relative aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl border border-gray-100">
                {/* Abstract overlay until real image is provided */}
                <div className="absolute inset-0 bg-gradient-to-tr from-navy to-secondary opacity-90" />
                <div className="absolute inset-0 flex items-center justify-center p-8 text-center">
                   <h3 className="text-white/20 text-5xl font-heading font-bold uppercase tracking-wider">
                      Prospark<br/>Vision
                   </h3>
                </div>
                {/* Decorative Elements */}
                <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-primary/20 rounded-full blur-3xl" />
                <div className="absolute top-10 -left-10 w-40 h-40 bg-secondary/20 rounded-full blur-3xl relative z-10" />
             </div>
             
             {/* Floating Stat Card */}
             <div className="absolute -bottom-8 -right-8 bg-white p-6 rounded-2xl shadow-xl border border-gray-50 hidden sm:block">
                <p className="text-sm text-gray-500 font-medium mb-1">Founded in</p>
                <p className="text-3xl font-heading font-bold text-primary">2020</p>
             </div>
          </motion.div>

          {/* Text Content */}
          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="space-y-8"
          >
            <div>
                <h2 className="text-primary font-medium tracking-wide uppercase mb-2">Our Philosophy</h2>
                <h3 className="text-4xl md:text-5xl font-heading font-bold text-navy mb-6">
                    More Than Just an Agency. <br/>
                    We Are Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">Growth Engine.</span>
                </h3>
                <p className="text-gray-600 font-body text-lg leading-relaxed">
                    At Prospark, we don't believe in vanity metrics. We believe in results that pay the bills. 
                    Our "Come As You Are" philosophy means we meet you where you are—whether you're a startup 
                    finding your footing or an enterprise seeking dominance—and we build the bridge to where you want to be.
                </p>
            </div>

            <div className="grid sm:grid-cols-3 gap-6">
                {stats.map((stat, idx) => (
                    <div key={idx} className="space-y-2">
                        <div className="w-10 h-10 rounded-full bg-secondary/10 flex items-center justify-center text-secondary mb-2">
                            <stat.icon className="w-5 h-5" />
                        </div>
                        <p className="text-2xl font-bold text-navy">{stat.value}</p>
                        <p className="text-sm text-gray-500">{stat.label}</p>
                    </div>
                ))}
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
