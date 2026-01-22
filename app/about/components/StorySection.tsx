'use client';

import { motion } from 'framer-motion';

export default function StorySection() {
  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-6">
                <h2 className="text-4xl font-heading font-bold text-navy">
                    Our Story: <br/>
                    <span className="text-primary">"Come As You Are"</span>
                </h2>
                <div className="space-y-4 text-gray-600 font-body text-lg leading-relaxed">
                    <p>
                        Prospark was born from a simple observation: Most agencies offer "packages," not solutions. They force businesses into boxes that don't fit.
                    </p>
                    <p>
                        We built Prospark to be the anti-agency. Our philosophy, <strong>"Come As You Are"</strong>, means we accept your business at any stage—whether you're a scrappy startup or an established enterprise—and we build a custom roadmap to get you to the next level.
                    </p>
                    <p>
                        No templates. No cookie-cutter strategies. Just pure, data-backed growth tailored to your unique DNA.
                    </p>
                </div>
            </div>
            
            <div className="relative h-[400px] bg-gray-100 rounded-3xl overflow-hidden">
                 {/* Visual Placeholder */}
                 <div className="absolute inset-0 bg-gradient-to-tr from-navy/90 to-secondary/80 flex items-center justify-center p-12 text-center text-white">
                    <blockquote className="text-2xl font-light italic">
                        "The measure of our success is not our portfolio, but your profit margin."
                    </blockquote>
                 </div>
            </div>
        </div>
      </div>
    </section>
  );
}
