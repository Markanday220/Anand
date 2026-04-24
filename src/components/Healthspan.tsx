import React from 'react';
import { motion } from 'framer-motion';
import { Zap, ShieldCheck, Timer } from 'lucide-react';

const Healthspan: React.FC = () => {
  const features = [
    {
      icon: Zap,
      title: "Rejuvenation",
      subtitle: "Cellular Renewal",
      desc: "Reverse the biological clock by flushing out cellular waste and restoring vital prana."
    },
    {
      icon: ShieldCheck,
      title: "Vitality",
      subtitle: "Peak Energy",
      desc: "Increase your metabolic rate and sustain high energy levels throughout your healthspan."
    },
    {
      icon: Timer,
      title: "Longevity",
      subtitle: "Extended Lifespan",
      desc: "Evidence-based tools to not just live longer, but to live better and stronger."
    }
  ];

  return (
    <section className="section-padding bg-luxury-charcoal text-white relative overflow-hidden">
      {/* Abstract patterns */}
      <div className="absolute inset-0 opacity-10 pointer-events-none">
        <div className="absolute top-[-20%] left-[-10%] w-[60%] h-[60%] bg-luxury-gold/30 blur-[150px] rounded-full" />
        <div className="absolute bottom-[-20%] right-[-10%] w-[60%] h-[60%] bg-white/20 blur-[150px] rounded-full" />
      </div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <div className="grid lg:grid-cols-2 gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h2 className="text-luxury-gold font-bold uppercase tracking-[0.4em] text-xs mb-6">Lifespan vs Healthspan</h2>
            <h3 className="text-5xl md:text-6xl font-serif mb-8 leading-tight">
              Increase Your <span className="text-luxury-gold italic">Healthspan</span> With Your Lifespan
            </h3>
            <p className="text-white/60 text-lg leading-relaxed mb-12 max-w-xl">
              AnandBodh is the first integrated ecosystem for health solutions and wellbeing. We don't just silence symptoms; we address the root causes at the tissue level.
            </p>
            
            <div className="space-y-8">
              {features.map((f, i) => (
                <div key={i} className="flex items-start gap-6 group">
                  <div className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center group-hover:bg-luxury-gold group-hover:text-luxury-charcoal transition-all shrink-0">
                    <f.icon className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-lg font-serif mb-1 group-hover:text-luxury-gold transition-colors">{f.title}</h4>
                    <p className="text-white/40 text-sm leading-relaxed">{f.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1 }}
            className="relative"
          >
            <div className="aspect-[4/5] rounded-[3rem] overflow-hidden">
              <img 
                src="https://images.unsplash.com/photo-1506126613408-eca07ce68773?auto=format&fit=crop&q=80&w=1000" 
                alt="Serene Wellness" 
                className="w-full h-full object-cover"
              />
            </div>
            {/* Overlay stats */}
            <div className="absolute -bottom-10 -left-10 bg-white p-8 rounded-[2rem] shadow-2xl hidden md:block">
              <p className="text-luxury-charcoal text-4xl font-serif mb-1">100%</p>
              <p className="text-luxury-charcoal/40 text-[10px] uppercase tracking-widest font-bold">Natural Reversal</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Healthspan;
