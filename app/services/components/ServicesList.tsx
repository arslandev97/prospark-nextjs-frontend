'use client';

import { motion } from 'framer-motion';
import { 
  Megaphone, 
  Search, 
  Palette, 
  Code2, 
  Smartphone, 
  Layers,
  ArrowRight,
  BarChart,
  Globe
} from 'lucide-react';
import Link from 'next/link';

const servicesList = [
  {
    icon: Search,
    title: "SEO & Organic Growth",
    description: "Rank #1 for high-value keywords. We specialize in Technical SEO, Content Strategy, and high-authority link building.",
    features: ["Keyword Dominance", "Technical Audits", "Local SEO", "Content Marketing"],
    color: "text-blue-600",
    bg: "bg-blue-50"
  },
  {
    icon: Megaphone,
    title: "Performance Marketing",
    description: "Stop wasting budget. We run high-ROI campaigns on Google, Meta, and LinkedIn that target your ideal customers.",
    features: ["PPC Management", "Social Media Ads", "Retargeting", "Ad Creative"],
    color: "text-orange-600",
    bg: "bg-orange-50"
  },
  {
    icon: Code2,
    title: "Custom Web Development",
    description: "Enterprise-grade websites built on Next.js and Laravel. Fast, secure, and designed to convert visitors into leads.",
    features: ["Next.js / React", "Laravel Backends", "eCommerce", "SaaS Platforms"],
    color: "text-green-600",
    bg: "bg-green-50"
  },
  {
    icon: Palette,
    title: "UI/UX & Branding",
    description: "World-class design that builds trust instantly. From logo systems to complete user interface design systems.",
    features: ["Brand Identity", "Web Design", "Mobile App UI", "Design Systems"],
    color: "text-purple-600",
    bg: "bg-purple-50"
  },
  {
    icon: Smartphone,
    title: "Mobile App Development",
    description: "Native and Cross-platform apps (Flutter/React Native) that offer seamless user experiences on iOS and Android.",
    features: ["iOS & Android", "Cross-Platform", "App Store ASO", "Maintenance"],
    color: "text-pink-600",
    bg: "bg-pink-50"
  },
   {
    icon: Layers,
    title: "Social Media Management",
    description: "Build a loyal community. We handle content creation, scheduling, and engagement to keep your brand top-of-mind.",
    features: ["Content Calendar", "Reels/Shorts", "Community Mgmt", "Analytics"],
    color: "text-yellow-600",
    bg: "bg-yellow-50"
  }
];

export default function ServicesList() {
  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {servicesList.map((service, idx) => (
                <motion.div
                    key={idx}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: idx * 0.1 }}
                    className="group bg-white rounded-3xl p-8 border border-gray-100 hover:border-primary/20 hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
                >
                    <div className={`w-14 h-14 rounded-2xl ${service.bg} ${service.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform`}>
                        <service.icon className="w-7 h-7" />
                    </div>
                    
                    <h3 className="text-2xl font-heading font-bold text-navy mb-3 group-hover:text-primary transition-colors">
                        {service.title}
                    </h3>
                    <p className="text-gray-600 mb-6 leading-relaxed">
                        {service.description}
                    </p>

                    <ul className="space-y-2 mb-8">
                        {service.features.map((feature, fIdx) => (
                            <li key={fIdx} className="flex items-center gap-2 text-sm text-gray-500">
                                <span className={`w-1.5 h-1.5 rounded-full ${service.bg.replace('bg-', 'bg-op-') /* Trick to use similar color or just gray */ } bg-gray-300`} /> 
                                {feature}
                            </li>
                        ))}
                    </ul>

                    <Link 
                        href={`/contact?service=${encodeURIComponent(service.title)}`}
                        className="inline-flex items-center gap-2 text-navy font-semibold text-sm hover:text-primary transition-colors"
                    >
                        Start Project <ArrowRight className="w-4 h-4" />
                    </Link>
                </motion.div>
            ))}
        </div>
      </div>
    </section>
  );
}
