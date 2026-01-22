'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';

const team = [
  {
    name: "Arslan Mughal",
    role: "Founder & Lead Developer",
    image: "/team/arslan.jpg", // Placeholder
    bio: "Full-stack architect with a passion for scalable systems."
  },
  {
    name: "Sarah Jenkins",
    role: "Head of Marketing",
    image: "/team/sarah.jpg",
    bio: "Data-driven strategist who turns clicks into revenue."
  },
  {
    name: "David Chen",
    role: "Creative Director",
    image: "/team/david.jpg",
    bio: "Award-winning designer obsessed with user experience."
  }
];

export default function TeamSection() {
  return (
    <section className="py-24 bg-gray-50">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-secondary font-medium tracking-wide uppercase mb-2">The Minds Behind Prospark</h2>
            <h3 className="text-4xl font-heading font-bold text-navy">Meet Your Growth Team</h3>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
            {team.map((member, idx) => (
                <motion.div 
                    key={idx}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: idx * 0.1 }}
                    className="bg-white p-6 rounded-3xl shadow-sm hover:shadow-xl transition-all text-center group"
                >
                    <div className="w-32 h-32 mx-auto rounded-full bg-gray-200 mb-6 overflow-hidden relative border-4 border-white shadow-lg">
                        {/* Placeholder for real image */}
                        <div className="w-full h-full bg-gradient-to-br from-gray-300 to-gray-400" />
                    </div>
                    <h4 className="text-xl font-heading font-bold text-navy">{member.name}</h4>
                    <p className="text-primary font-medium text-sm mb-4">{member.role}</p>
                    <p className="text-gray-500 text-sm leading-relaxed">{member.bio}</p>
                </motion.div>
            ))}
        </div>
      </div>
    </section>
  );
}
