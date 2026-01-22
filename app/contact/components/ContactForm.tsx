'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Check, CheckCircle2 } from 'lucide-react';

const services = ["Web Development", "SEO & Marketing", "Mobile App", "Branding/UI", "Other"];
const budgets = ["<$1k", "$1k - $5k", "$5k - $10k", "$10k+"];

export default function ContactForm() {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    service: '',
    budget: '',
    name: '',
    email: '',
    message: ''
  });

  const handleNext = () => {
    if (step < 3) setStep(step + 1);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate submission
    setTimeout(() => setStep(4), 1000);
  };

  return (
    <div className="bg-white rounded-3xl shadow-xl p-8 md:p-12 border border-gray-100 relative overflow-hidden">
      
      {/* Progress Bar */}
      <div className="absolute top-0 left-0 w-full h-1.5 bg-gray-100">
        <motion.div 
            className="h-full bg-gradient-to-r from-primary to-secondary"
            initial={{ width: "0%" }}
            animate={{ width: step === 4 ? "100%" : `${step * 33.33}%` }}
        />
      </div>

      <AnimatePresence mode="wait">
        
        {/* Step 1: Service */}
        {step === 1 && (
            <motion.div
                key="step1"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-6"
            >
                <h3 className="text-2xl font-heading font-bold text-navy">What can we help you with?</h3>
                <div className="grid grid-cols-2 gap-4">
                    {services.map(s => (
                        <button
                            key={s}
                            onClick={() => setFormData({...formData, service: s})}
                            className={`p-4 rounded-xl border-2 text-left font-medium transition-all ${
                                formData.service === s 
                                ? 'border-primary bg-primary/5 text-primary' 
                                : 'border-gray-100 hover:border-blue-200 text-gray-600'
                            }`}
                        >
                            {s}
                        </button>
                    ))}
                </div>
                <div className="pt-4 flex justify-end">
                    <button 
                        onClick={handleNext}
                        disabled={!formData.service}
                        className="btn-primary flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed bg-navy text-white px-6 py-3 rounded-xl font-bold hover:bg-primary transition-colors"
                    >
                        Next Step <ArrowRight className="w-4 h-4" />
                    </button>
                </div>
            </motion.div>
        )}

        {/* Step 2: Budget */}
        {step === 2 && (
            <motion.div
                key="step2"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="space-y-6"
            >
                <h3 className="text-2xl font-heading font-bold text-navy">What is your estimated budget?</h3>
                <div className="grid grid-cols-2 gap-4">
                    {budgets.map(b => (
                        <button
                            key={b}
                            onClick={() => setFormData({...formData, budget: b})}
                            className={`p-4 rounded-xl border-2 text-left font-medium transition-all ${
                                formData.budget === b 
                                ? 'border-primary bg-primary/5 text-primary' 
                                : 'border-gray-100 hover:border-blue-200 text-gray-600'
                            }`}
                        >
                            {b}
                        </button>
                    ))}
                </div>
                <div className="pt-4 flex justify-between">
                     <button onClick={() => setStep(1)} className="text-gray-400 hover:text-navy font-medium">Back</button>
                    <button 
                        onClick={handleNext}
                        disabled={!formData.budget}
                        className="btn-primary flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed bg-navy text-white px-6 py-3 rounded-xl font-bold hover:bg-primary transition-colors"
                    >
                        Next Step <ArrowRight className="w-4 h-4" />
                    </button>
                </div>
            </motion.div>
        )}

        {/* Step 3: Details */}
        {step === 3 && (
            <motion.form
                key="step3"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                onSubmit={handleSubmit}
                className="space-y-6"
            >
                <h3 className="text-2xl font-heading font-bold text-navy">Can we get your details?</h3>
                <div className="space-y-4">
                    <input 
                        type="text" 
                        placeholder="Your Name" 
                        required
                        className="w-full p-4 rounded-xl bg-gray-50 border border-gray-100 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
                        onChange={e => setFormData({...formData, name: e.target.value})}
                    />
                    <input 
                        type="email" 
                        placeholder="Business Email" 
                        required
                        className="w-full p-4 rounded-xl bg-gray-50 border border-gray-100 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
                        onChange={e => setFormData({...formData, email: e.target.value})}
                    />
                    <textarea 
                        rows={3}
                        placeholder="Tell us a bit about the project..." 
                        className="w-full p-4 rounded-xl bg-gray-50 border border-gray-100 focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
                        onChange={e => setFormData({...formData, message: e.target.value})}
                    />
                </div>
                <div className="pt-4 flex justify-between items-center">
                    <button type="button" onClick={() => setStep(2)} className="text-gray-400 hover:text-navy font-medium">Back</button>
                    <button 
                        type="submit"
                        className="btn-primary flex items-center gap-2 bg-primary text-white px-8 py-3 rounded-xl font-bold hover:bg-orange-600 transition-colors shadow-lg shadow-primary/20"
                    >
                        Send Inquiry <ArrowRight className="w-4 h-4" />
                    </button>
                </div>
            </motion.form>
        )}

        {/* Step 4: Success */}
        {step === 4 && (
            <motion.div
                key="step4"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-12"
            >
                <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-6">
                    <CheckCircle2 className="w-10 h-10" />
                </div>
                <h3 className="text-3xl font-heading font-bold text-navy mb-4">Inquiry Received!</h3>
                <p className="text-gray-600 mb-8">
                    Thanks {formData.name}, we've received your details.<br/> 
                    Our team will analyze your requirements and get back to you within 24 hours.
                </p>
                <button onClick={() => window.location.reload()} className="text-primary font-medium hover:underline">
                    Send another message
                </button>
            </motion.div>
        )}

      </AnimatePresence>
    </div>
  );
}
