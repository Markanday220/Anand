import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Send, CheckCircle2 } from 'lucide-react';

interface EnrollModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const EnrollModal: React.FC<EnrollModalProps> = ({ isOpen, onClose }) => {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    condition: 'General Wellness'
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate form submission
    setIsSubmitted(true);
    setTimeout(() => {
      setIsSubmitted(false);
      onClose();
    }, 3000);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-luxury-charcoal/60 backdrop-blur-sm"
          />
          
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="relative w-full max-w-lg bg-white rounded-[2.5rem] shadow-2xl overflow-hidden"
          >
            <button 
              onClick={onClose}
              className="absolute top-6 right-6 w-10 h-10 rounded-full bg-luxury-offwhite flex items-center justify-center hover:bg-luxury-charcoal hover:text-white transition-all z-10"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="p-10 md:p-12">
              {!isSubmitted ? (
                <>
                  <div className="mb-8">
                    <h3 className="text-3xl font-serif text-luxury-charcoal mb-2">Begin Your Journey</h3>
                    <p className="text-luxury-charcoal/50 text-sm">Enter your details to schedule your Nadi Pareeksha assessment.</p>
                  </div>

                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div>
                      <label className="block text-[10px] uppercase tracking-widest font-bold text-luxury-charcoal/40 mb-2 ml-1">Full Name</label>
                      <input 
                        required
                        type="text" 
                        placeholder="John Doe"
                        className="w-full px-6 py-4 bg-luxury-offwhite border-none rounded-2xl focus:ring-2 focus:ring-luxury-gold/20 transition-all outline-none text-luxury-charcoal"
                        value={formData.name}
                        onChange={(e) => setFormData({...formData, name: e.target.value})}
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] uppercase tracking-widest font-bold text-luxury-charcoal/40 mb-2 ml-1">Email Address</label>
                      <input 
                        required
                        type="email" 
                        placeholder="john@example.com"
                        className="w-full px-6 py-4 bg-luxury-offwhite border-none rounded-2xl focus:ring-2 focus:ring-luxury-gold/20 transition-all outline-none text-luxury-charcoal"
                        value={formData.email}
                        onChange={(e) => setFormData({...formData, email: e.target.value})}
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] uppercase tracking-widest font-bold text-luxury-charcoal/40 mb-2 ml-1">Phone Number</label>
                      <input 
                        required
                        type="tel" 
                        placeholder="+91 98765 43210"
                        className="w-full px-6 py-4 bg-luxury-offwhite border-none rounded-2xl focus:ring-2 focus:ring-luxury-gold/20 transition-all outline-none text-luxury-charcoal"
                        value={formData.phone}
                        onChange={(e) => setFormData({...formData, phone: e.target.value})}
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] uppercase tracking-widest font-bold text-luxury-charcoal/40 mb-2 ml-1">Primary Goal</label>
                      <select 
                        className="w-full px-6 py-4 bg-luxury-offwhite border-none rounded-2xl focus:ring-2 focus:ring-luxury-gold/20 transition-all outline-none text-luxury-charcoal appearance-none cursor-pointer"
                        value={formData.condition}
                        onChange={(e) => setFormData({...formData, condition: e.target.value})}
                      >
                        <option>General Wellness</option>
                        <option>Diabetes Reversal</option>
                        <option>Stress Management</option>
                        <option>BP & Heart Health</option>
                        <option>Weight Transformation</option>
                      </select>
                    </div>

                    <button type="submit" className="luxury-button w-full flex items-center justify-center gap-3 mt-8">
                      Enroll Now
                      <Send className="w-4 h-4" />
                    </button>
                  </form>
                </>
              ) : (
                <motion.div 
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-12"
                >
                  <div className="w-20 h-20 bg-green-50 text-green-500 rounded-full flex items-center justify-center mx-auto mb-6">
                    <CheckCircle2 className="w-10 h-10" />
                  </div>
                  <h3 className="text-2xl font-serif text-luxury-charcoal mb-4">Request Received</h3>
                  <p className="text-luxury-charcoal/50 leading-relaxed">
                    Master Shivachittam's team will contact you within 24 hours to schedule your Prakriti Analysis.
                  </p>
                </motion.div>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default EnrollModal;
