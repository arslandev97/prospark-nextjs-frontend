import Link from 'next/link';
import { Facebook, Twitter, Linkedin, Instagram, ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { Zap } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-navy text-white pt-20 pb-10 overflow-hidden relative">
      <div className="absolute top-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-white/10 to-transparent" />
      
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-20">
            {/* Brand Column */}
            <div className="space-y-6">
                <div className="flex items-center gap-2">
                    <div className="w-8 h-8 bg-gradient-to-br from-primary to-secondary rounded-lg flex items-center justify-center text-white">
                        <Zap className="w-5 h-5 fill-current" />
                    </div>
                    <span className="text-2xl font-heading font-bold">Prospark</span>
                </div>
                <p className="text-gray-400 text-sm leading-relaxed max-w-xs">
                    Your growth partner for scaling brand dominance. We build high-conversion digital ecosystems for forward-thinking companies.
                </p>
                <div className="flex gap-4">
                    {[Facebook, Twitter, Linkedin, Instagram].map((Icon, idx) => (
                        <a key={idx} href="#" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center hover:bg-primary transition-colors">
                            <Icon className="w-4 h-4" />
                        </a>
                    ))}
                </div>
            </div>

            {/* Quick Links */}
            <div>
                <h4 className="font-heading font-bold text-lg mb-6">Company</h4>
                <ul className="space-y-4 text-gray-400">
                    {['About Us', 'Case Studies', 'Services', 'Careers', 'Contact'].map(item => (
                        <li key={item}>
                            <Link href="#" className="hover:text-white transition-colors">{item}</Link>
                        </li>
                    ))}
                </ul>
            </div>

            {/* Services */}
            <div>
                <h4 className="font-heading font-bold text-lg mb-6">Expertise</h4>
                <ul className="space-y-4 text-gray-400">
                    {['Web Development', 'Search Engine Optimization', 'Brand Identity', 'Mobile Apps', 'Performance Marketing'].map(item => (
                        <li key={item}>
                            <Link href="#" className="hover:text-white transition-colors">{item}</Link>
                        </li>
                    ))}
                </ul>
            </div>

            {/* Trust Badges */}
            <div>
                 <h4 className="font-heading font-bold text-lg mb-6">Verified Partner</h4>
                 <div className="space-y-4">
                    <div className="flex items-center gap-3 p-3 bg-white/5 rounded-xl border border-white/5">
                        <div className="w-3 h-3 bg-green-500 rounded-full" />
                        <div>
                            <p className="text-xs text-gray-400">Upwork Top Rated</p>
                            <p className="font-bold text-sm">100% Job Success</p>
                        </div>
                    </div>
                    <div className="flex items-center gap-3 p-3 bg-white/5 rounded-xl border border-white/5">
                        <div className="w-3 h-3 bg-green-500 rounded-full" />
                        <div>
                            <p className="text-xs text-gray-400">Fiverr Pro</p>
                            <p className="font-bold text-sm">Veterans</p>
                        </div>
                    </div>
                 </div>
            </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-gray-500">
            <p>© {currentYear} Prospark Agency. All rights reserved.</p>
            <div className="flex gap-8">
                <Link href="#" className="hover:text-white">Privacy Policy</Link>
                <Link href="#" className="hover:text-white">Terms of Service</Link>
            </div>
        </div>
      </div>
    </footer>
  );
}
