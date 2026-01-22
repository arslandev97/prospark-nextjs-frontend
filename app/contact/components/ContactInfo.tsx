'use client';

import { Mail, MapPin, Phone } from 'lucide-react';

export default function ContactInfo() {
  return (
    <div className="space-y-8">
      <div>
        <h3 className="text-xl font-heading font-bold text-navy mb-4">Contact Information</h3>
        <p className="text-gray-600 leading-relaxed">
            Have a question? Reach out to us directly. We're always open to discussing new projects, creative ideas, or opportunities to be part of your vision.
        </p>
      </div>

      <div className="space-y-6">
        <div className="flex items-start gap-4">
            <div className="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center text-secondary shrink-0">
                <Mail className="w-5 h-5" />
            </div>
            <div>
                <p className="text-sm font-bold text-navy">Email Us</p>
                <a href="mailto:hello@prospark.agency" className="text-gray-600 hover:text-primary">hello@prospark.agency</a>
            </div>
        </div>

        <div className="flex items-start gap-4">
            <div className="w-10 h-10 rounded-full bg-orange-50 flex items-center justify-center text-primary shrink-0">
                <Phone className="w-5 h-5" />
            </div>
            <div>
                <p className="text-sm font-bold text-navy">Call Us</p>
                <a href="tel:+1234567890" className="text-gray-600 hover:text-primary">+1 (555) 123-4567</a>
            </div>
        </div>

        <div className="flex items-start gap-4">
            <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center text-gray-600 shrink-0">
                <MapPin className="w-5 h-5" />
            </div>
            <div>
                <p className="text-sm font-bold text-navy">Visit Us</p>
                <p className="text-gray-600">
                    123 Innovation Dr,<br/>
                    Tech City, TC 90210
                </p>
            </div>
        </div>
      </div>

      {/* Trust Message */}
      <div className="p-6 bg-gray-50 rounded-2xl border border-gray-100">
         <p className="text-sm text-gray-500 italic">
            "Prospark turned our messy ideas into a clear, profitable digital strategy. Highly recommended."
         </p>
         <p className="text-xs font-bold text-navy mt-2">- CEO, TechStart Inc.</p>
      </div>
    </div>
  );
}
