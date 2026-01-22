'use client';

import { motion } from 'framer-motion';
import { Calendar, User, Clock, ArrowLeft } from 'lucide-react';
import Link from 'next/link';

interface BlogPostHeaderProps {
  title: string;
  category: string;
  date: string;
  author: string;
  readTime: string;
}

export default function BlogPostHeader({ title, category, date, author, readTime }: BlogPostHeaderProps) {
  return (
    <div className="pt-32 pb-12 bg-gray-50">
      <div className="container mx-auto px-4 md:px-6 max-w-4xl">
        <Link href="/blog" className="inline-flex items-center gap-2 text-gray-500 hover:text-primary mb-8 transition-colors">
            <ArrowLeft className="w-4 h-4" /> Back to Insights
        </Link>
        
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
        >
            <div className="inline-block px-3 py-1 bg-white border border-gray-200 rounded-full text-secondary text-sm font-bold uppercase tracking-wider mb-6">
                {category}
            </div>
            
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-heading font-bold text-navy leading-tight mb-8">
                {title}
            </h1>

            <div className="flex flex-wrap items-center gap-6 text-gray-500 text-sm font-medium border-t border-gray-200 pt-6">
                <div className="flex items-center gap-2">
                    <User className="w-4 h-4" />
                    <span>{author}</span>
                </div>
                <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4" />
                    <span>{date}</span>
                </div>
                <div className="flex items-center gap-2">
                    <Clock className="w-4 h-4" />
                    <span>{readTime}</span>
                </div>
            </div>
        </motion.div>
      </div>
    </div>
  );
}
