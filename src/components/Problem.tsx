import React from 'react';
import { motion } from 'framer-motion';
import { AlertCircle, TrendingUp, BatteryLow, Activity } from 'lucide-react';

const Problem: React.FC = () => {
  const painPoints = [
    {
      icon: <BatteryLow className="w-6 h-6" />,
      title: "Low Prana (Fatigue)",
      desc: "Chronic exhaustion and brain fog are signs of depleted life force energy. Your body is out of sync with its natural rhythm."
    },
    {
      icon: <TrendingUp className="w-6 h-6" />,
      title: "Weak Agni (Digestion)",
      desc: "Bloating, acidity, and weight gain are early warnings of a weak digestive fire, leading to toxin accumulation (Ama)."
    },
    {
      icon: <Activity className="w-6 h-6" />,
      title: "Chronic Imbalance",
      desc: "Diabetes, high blood pressure, and obesity are not just conditions; they are manifestations of long-term lifestyle deviations."
    },
    {
      icon: <AlertCircle className="w-6 h-6" />,
      title: "Mental & Spiritual Stress",
      desc: "Stress is a disconnection from Dharma. It creates inflammation that masks your true health and vitality."
    }
  ];

  return (
    <section className="bg-luxury-charcoal text-white section-padding overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <motion.span 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-luxury-gold text-xs font-semibold tracking-[0.3em] uppercase mb-4 block"
          >
            The Silent Crisis
          </motion.span>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-4xl md:text-5xl font-serif mb-6"
          >
            Managing Symptoms is <span className="text-luxury-gold italic">Not Healing.</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-white/60 max-w-2xl mx-auto text-lg"
          >
            Modern medicine often masks the problem. We address the root cause of chronic lifestyle conditions.
          </motion.p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {painPoints.map((point, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              className="p-8 rounded-2xl bg-white/5 border border-white/10 hover:border-luxury-gold/30 transition-all group"
            >
              <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform text-luxury-gold">
                {point.icon}
              </div>
              <h3 className="text-xl font-medium mb-4">{point.title}</h3>
              <p className="text-white/50 text-sm leading-relaxed">{point.desc}</p>
            </motion.div>
          ))}
        </div>

        {/* Shock / Data Section integrated */}
        <div className="mt-32 pt-20 border-t border-white/10">
          <div className="grid md:grid-cols-3 gap-12 text-center">
            {[
              { value: 425, suffix: "M+", label: "People Living with Diabetes" },
              { value: 1.6, suffix: "B+", label: "Suffering from Hypertension" },
              { value: 80, suffix: "%", label: "Cases are Reversible" }
            ].map((stat, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ delay: 0.5 + idx * 0.1 }}
              >
                <div className="text-5xl md:text-6xl font-serif text-luxury-gold mb-2">
                  {stat.value}{stat.suffix}
                </div>
                <div className="text-white/40 text-xs font-semibold tracking-widest uppercase">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Problem;
