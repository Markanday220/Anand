import React from 'react';
import { motion } from 'framer-motion';
import { Leaf, Zap, Moon, Heart, Sparkles } from 'lucide-react';

const Authority: React.FC = () => {
  const pillars = [
    {
      icon: <Leaf className="w-6 h-6" />,
      title: "Ayurveda",
      desc: "Balance your Doshas and awaken your Agni (digestive fire) through seasonal nourishment and Nadi Pareeksha."
    },
    {
      icon: <Zap className="w-6 h-6" />,
      title: "Naturopathy",
      desc: "Align with the five elements of nature to detoxify your system and strengthen your life force (Prana)."
    },
    {
      icon: <Sparkles className="w-6 h-6" />,
      title: "Yoga & Meditation",
      desc: "Ancient yogic disciplines to purify the mind, reduce stress, and achieve spiritual and physical harmony."
    },
    {
      icon: <Heart className="w-6 h-6" />,
      title: "Nature Wisdom",
      desc: "Living by Dharma—breathing with awareness, resting with the moon, and waking with the sun."
    }
  ];

  return (
    <div className="overflow-hidden">
      {/* Authority Section */}
      <section className="section-padding bg-luxury-offwhite">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            className="relative"
          >
            <div className="relative aspect-square rounded-3xl overflow-hidden shadow-2xl z-10">
              <img 
                src="https://images.unsplash.com/photo-1545205597-3d9d02c29597?auto=format&fit=crop&q=80&w=1000" 
                alt="Master Shivachittam - Anandbodh Founder" 
                className="object-cover w-full h-full"
              />
            </div>
            <div className="absolute -bottom-10 -right-10 glass-card p-8 rounded-2xl z-20 max-w-xs bg-white shadow-2xl">
              <p className="text-luxury-charcoal font-serif italic text-lg mb-4">
                "To live by nature is to live by Dharma—it is the path to a happy life."
              </p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-luxury-charcoal flex items-center justify-center">
                  <span className="text-white text-[10px] font-bold">MS</span>
                </div>
                <div>
                  <p className="text-sm font-bold">Master Shivachittam</p>
                  <p className="text-[10px] text-luxury-charcoal/50 uppercase tracking-wider">Founder, Anandbodh</p>
                </div>
              </div>
            </div>
          </motion.div>

          <div>
            <span className="text-luxury-gold text-xs font-semibold tracking-[0.3em] uppercase mb-4 block">Our Sacred Philosophy</span>
            <h2 className="text-4xl md:text-5xl font-serif text-luxury-charcoal mb-8 leading-tight">
              A Legacy of <span className="text-luxury-gold italic">30 Years</span> in Holistic Healing.
            </h2>
            <div className="space-y-6">
              <p className="text-luxury-charcoal/70 leading-relaxed">
                Founded in 2002, Anandbodh is built on the wisdom of Master Shivachittam. Certified by the Ministry of AYUSH, we integrate Psychotherapy, Ayurveda, and Naturopathy to treat the root cause of imbalances.
              </p>
              <div className="flex gap-8 pt-4">
                <div className="flex flex-col">
                  <span className="text-3xl font-serif text-luxury-charcoal">30+</span>
                  <span className="text-[10px] text-luxury-charcoal/50 uppercase tracking-widest font-bold">Years Experience</span>
                </div>
                <div className="flex flex-col">
                  <span className="text-3xl font-serif text-luxury-charcoal">AYUSH</span>
                  <span className="text-[10px] text-luxury-charcoal/50 uppercase tracking-widest font-bold">Certified Mastery</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Method Section (4 Pillars) */}
      <section id="method" className="section-padding bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-5xl font-serif text-luxury-charcoal mb-6">The 4 Pillars of Transformation</h2>
            <p className="text-luxury-charcoal/50 max-w-2xl mx-auto">A comprehensive system that leaves no stone unturned in your journey to health.</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {pillars.map((pillar, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                whileHover={{ y: -10 }}
                className="p-10 rounded-[2.5rem] bg-luxury-offwhite border border-luxury-charcoal/5 hover:bg-white hover:shadow-2xl transition-all duration-500"
              >
                <div className="w-14 h-14 rounded-2xl bg-luxury-charcoal text-white flex items-center justify-center mb-8 shadow-lg">
                  {pillar.icon}
                </div>
                <h3 className="text-xl font-medium mb-4 text-luxury-charcoal">{pillar.title}</h3>
                <p className="text-luxury-charcoal/60 text-sm leading-relaxed">{pillar.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Authority;
