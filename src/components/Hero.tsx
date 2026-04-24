import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle2 } from 'lucide-react';

interface HeroProps {
  onEnroll: () => void;
}

const Hero: React.FC<HeroProps> = ({ onEnroll }) => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      {/* Background elements */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-0 right-0 w-1/2 h-1/2 bg-luxury-gold/5 blur-[120px] rounded-full" />
        <div className="absolute bottom-0 left-0 w-1/3 h-1/3 bg-luxury-charcoal/5 blur-[100px] rounded-full" />
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10 grid lg:grid-cols-2 gap-16 items-center">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <div className="inline-flex items-center gap-2 px-4 py-1 rounded-full bg-luxury-charcoal/5 border border-luxury-charcoal/10 mb-8">
            <span className="w-2 h-2 rounded-full bg-luxury-gold animate-pulse" />
            <span className="text-xs font-semibold tracking-widest text-luxury-charcoal/60 uppercase">Founded by Master Shivachittam</span>
          </div>
          
          <h1 className="text-5xl md:text-7xl font-serif text-luxury-charcoal mb-6 leading-[1.1]">
            Anandbodh: <span className="text-luxury-charcoal/40 italic">The Happy Life.</span>
          </h1>
          
          <p className="text-xl text-luxury-charcoal/60 mb-10 leading-relaxed max-w-lg">
            Ancient Wisdom for Modern Healing. Reclaim your health through the sacred discipline of Ayurveda, Naturopathy, and Yoga.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center gap-6">
            <button 
              onClick={onEnroll}
              className="luxury-button flex items-center gap-2 group w-full sm:w-auto justify-center"
            >
              Start Your Healing Journey
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>

          <div className="mt-16 flex flex-wrap gap-x-10 gap-y-4">
            {['AYUSH Certified', 'Nature Wisdom', 'Pulse Diagnosis'].map((badge) => (
              <div key={badge} className="flex items-center gap-2 text-luxury-charcoal/50">
                <CheckCircle2 className="w-4 h-4 text-luxury-gold" />
                <span className="text-xs font-medium tracking-wide uppercase">{badge}</span>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="relative hidden lg:block"
        >
          <div className="relative aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl">
            <img 
              src="https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&q=80&w=1000" 
              alt="Premium Wellness" 
              className="object-cover w-full h-full grayscale-[0.2]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-luxury-charcoal/20 to-transparent" />
          </div>
          
          {/* Floating glass elements */}
          <motion.div 
            animate={{ y: [0, -15, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-10 -left-10 glass-card p-6 rounded-2xl w-48"
          >
            <p className="text-xs text-luxury-charcoal/50 mb-1">Blood Sugar Level</p>
            <div className="flex items-baseline gap-2">
              <span className="text-2xl font-bold text-luxury-charcoal">-24%</span>
              <span className="text-[10px] text-green-500 font-bold uppercase">Decreased</span>
            </div>
          </motion.div>

          <motion.div 
            animate={{ y: [0, 15, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            className="absolute bottom-10 -right-10 glass-card p-6 rounded-2xl w-48"
          >
            <p className="text-xs text-luxury-charcoal/50 mb-1">Daily Stress</p>
            <div className="flex items-baseline gap-2">
              <span className="text-2xl font-bold text-luxury-charcoal">Low</span>
              <span className="text-[10px] text-green-500 font-bold uppercase">Optimal</span>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
