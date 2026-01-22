'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { MessageSquare, X, ArrowRight, XCircle } from 'lucide-react';
import { useState, useEffect } from 'react';
import Link from 'next/link';

export default function FloatingCTA() {
  const [isVisible, setIsVisible] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  // Show button after scrolling down 300px
  useEffect(() => {
    const toggleVisibility = () => {
      if (window.scrollY > 300) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };
    window.addEventListener('scroll', toggleVisibility);
    return () => window.removeEventListener('scroll', toggleVisibility);
  }, []);

  return (
    <AnimatePresence>
      {isVisible && (
        <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-4">
            
            {/* Pop-up Mini Form / Message (Optional expansion) */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9, y: 20 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.9, y: 20 }}
                        className="bg-white p-6 rounded-2xl shadow-2xl border border-gray-100 w-80 mb-2"
                    >
                        <div className="flex justify-between items-center mb-4">
                            <h3 className="font-heading font-semibold text-navy">Let's Talk Growth</h3>
                            <button onClick={() => setIsOpen(false)} className="text-gray-400 hover:text-red-500 transition-colors">
                                <XCircle className="w-5 h-5" />
                            </button>
                        </div>
                        <p className="text-sm text-gray-600 mb-4">
                            Ready to scale? Book a generic free consultation call with our experts.
                        </p>
                        <Link 
                            href="/contact" 
                            className="w-full inline-flex items-center justify-center gap-2 bg-primary text-white py-3 rounded-xl font-medium hover:bg-orange-600 transition-colors"
                        >
                            Book Call Now <ArrowRight className="w-4 h-4" />
                        </Link>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Floating Toggle Button */}
            <motion.button
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                exit={{ scale: 0 }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setIsOpen(!isOpen)}
                className="group flex items-center gap-3 bg-navy text-white px-5 py-4 rounded-full shadow-lg hover:shadow-primary/30 transition-all border border-navy hover:border-primary"
            >
                {isOpen ? (
                    <X className="w-6 h-6" />
                ) : (
                    <>
                        <span className="font-medium hidden sm:block">Start Project</span>
                        <div className="relative">
                            <MessageSquare className="w-6 h-6" />
                            <span className="absolute -top-1 -right-1 w-3 h-3 bg-primary rounded-full border-2 border-navy animate-pulse" />
                        </div>
                    </>
                )}
            </motion.button>
        </div>
      )}
    </AnimatePresence>
  );
}
