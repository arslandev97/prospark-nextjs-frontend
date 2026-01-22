'use client';

import { motion } from 'framer-motion';

export default function ContactHero() {
  return (
    <section className="pt-32 pb-12 bg-navy text-white text-center rounded-b-3xl">
      <div className="container mx-auto px-4">
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
        >
            <h1 className="text-4xl md:text-6xl font-heading font-bold mb-6">
                Let's Build Something <br/>
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-secondary">Extraordinary.</span>
            </h1>
            <p className="text-gray-300 text-lg max-w-2xl mx-auto">
                Ready to scale? Tell us about your project, and we'll build the roadmap to get you there.
            </p>
        </motion.div>
      </div>
    </section>
  );
}
