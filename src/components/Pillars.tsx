import React from 'react';
import { motion } from 'framer-motion';
import { Activity, Brain, Heart, Sparkles } from 'lucide-react';

const Pillars: React.FC = () => {
  const pillars = [
    {
      icon: Activity,
      title: "Physical Health",
      description: "Optimizing the body's structural and metabolic functions through ancient movement and natural nutrition.",
      color: "bg-blue-50 text-blue-600"
    },
    {
      icon: Brain,
      title: "Mental Health",
      description: "Cultivating a clear, focused, and resilient mind to navigate the stresses of modern existence.",
      color: "bg-purple-50 text-purple-600"
    },
    {
      icon: Heart,
      title: "Emotional Health",
      description: "Achieving balance and harmony in your inner world, allowing for authentic joy and peace.",
      color: "bg-red-50 text-red-600"
    },
    {
      icon: Sparkles,
      title: "Spiritual Health",
      description: "Connecting with your higher purpose and the universal prana that flows through all tissues.",
      color: "bg-amber-50 text-amber-600"
    }
  ];

  return (
    <section className="section-padding bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="text-center mb-20">
          <h2 className="text-[10px] uppercase tracking-[0.3em] font-bold text-luxury-gold mb-4">Integrated Ecosystem</h2>
          <h3 className="text-4xl md:text-5xl font-serif text-luxury-charcoal mb-6">
            The Four Pillars of <span className="italic">True Wellbeing</span>
          </h3>
          <p className="text-luxury-charcoal/50 max-w-2xl mx-auto text-lg leading-relaxed">
            If we lived in perfect bio-psycho-social and spiritual harmony, we wouldn't get the "issues in our tissues." Our ecosystem addresses the root causes.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {pillars.map((pillar, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="p-10 rounded-[2.5rem] bg-luxury-offwhite border border-luxury-charcoal/5 hover:border-luxury-gold/20 transition-all group"
            >
              <div className={`w-16 h-16 rounded-2xl ${pillar.color} flex items-center justify-center mb-8 group-hover:scale-110 transition-transform duration-500`}>
                <pillar.icon className="w-8 h-8" />
              </div>
              <h4 className="text-xl font-serif text-luxury-charcoal mb-4">{pillar.title}</h4>
              <p className="text-luxury-charcoal/50 text-sm leading-relaxed">
                {pillar.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Pillars;
