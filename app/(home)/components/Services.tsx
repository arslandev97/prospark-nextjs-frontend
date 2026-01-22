'use client';

import { motion } from 'framer-motion';
import { 
  Megaphone, 
  Search, 
  Palette, 
  Code2, 
  Smartphone, 
  Layers,
  ArrowUpRight 
} from 'lucide-react';
import Link from 'next/link';

const services = [
  {
    title: "Digital Marketing",
    description: "Data-driven campaigns that convert clicks into customers.",
    icon: Megaphone,
    color: "bg-orange-50 text-primary",
    colSpan: "col-span-12 md:col-span-6 lg:col-span-4",
    delay: 0
  },
  {
    title: "SEO Optimization",
    description: "Rank #1 on Google and dominate your niche organically.",
    icon: Search,
    color: "bg-blue-50 text-secondary",
    colSpan: "col-span-12 md:col-span-6 lg:col-span-4",
    delay: 0.1
  },
  {
    title: "UI/UX Design",
    description: "Turn complex flows into beautiful, intuitive experiences.",
    icon: Palette,
    color: "bg-purple-50 text-purple-600",
    colSpan: "col-span-12 md:col-span-6 lg:col-span-4",
    delay: 0.2
  },
  {
    title: "Web Development",
    description: "Blazing fast, secure, and scalable websites (Next.js/Laravel).",
    icon: Code2,
    color: "bg-green-50 text-green-600",
    colSpan: "col-span-12 md:col-span-8", // Larger block
    delay: 0.3
  },
  {
    title: "Mobile App Dev",
    description: "Native iOS & Android apps built for performance.",
    icon: Smartphone,
    color: "bg-pink-50 text-pink-600",
    colSpan: "col-span-12 md:col-span-4",
    delay: 0.4
  },
  {
    title: "Branding & Strategy",
    description: "Build a brand identity that leaves a lasting legacy.",
    icon: Layers,
    color: "bg-yellow-50 text-yellow-600",
    colSpan: "col-span-12",
    delay: 0.5
  }
];

export default function Services() {
  return (
    <section className="py-24 bg-gray-50/50">
      <div className="container mx-auto px-4 md:px-6">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-heading font-bold text-navy"
          >
            Digital Solutions That <span className="text-secondary">Ignite Growth</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-lg text-gray-600 font-body"
          >
            A full-suite agency for brands that want to dominate their market.
          </motion.p>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-12 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: service.delay, duration: 0.5 }}
              className={`${service.colSpan} group relative bg-white rounded-3xl p-8 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 border border-gray-100 overflow-hidden`}
            >
               {/* Hover Gradient Overlay */}
               <div className="absolute inset-0 bg-gradient-to-br from-transparent to-gray-50 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
               
               <div className="relative z-10 flex flex-col h-full justify-between gap-6">
                  {/* Icon */}
                  <div className={`w-14 h-14 rounded-2xl flex items-center justify-center ${service.color} group-hover:scale-110 transition-transform duration-300`}>
                    <service.icon className="w-7 h-7" />
                  </div>

                  {/* Content */}
                  <div>
                    <h3 className="text-2xl font-heading font-semibold text-navy mb-2 group-hover:text-primary transition-colors">
                      {service.title}
                    </h3>
                    <p className="text-gray-600 text-lg leading-relaxed">
                      {service.description}
                    </p>
                  </div>

                  {/* Link Hint */}
                  <div className="flex items-center gap-2 text-sm font-medium text-gray-400 group-hover:text-secondary transition-colors">
                    <span>Learn more</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </div>
               </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="mt-16 text-center"
        >
            <Link 
                href="/services" 
                className="inline-flex items-center gap-2 text-navy font-semibold hover:text-primary transition-colors border-b-2 border-primary/20 hover:border-primary pb-1"
            >
                View all technologies we use <ArrowUpRight className="w-4 h-4" />
            </Link>
        </motion.div>

      </div>
    </section>
  );
}
