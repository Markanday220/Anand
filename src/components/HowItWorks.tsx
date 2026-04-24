import React from 'react';
import { motion } from 'framer-motion';
import { Search, Map, Compass, Star, Check } from 'lucide-react';

interface HowItWorksProps {
  onEnroll: () => void;
}

const HowItWorks: React.FC<HowItWorksProps> = ({ onEnroll }) => {
  const steps = [
    {
      icon: <Search className="w-6 h-6" />,
      title: "Prakriti & Nadi Analysis",
      desc: "We begin with Nadi Pareeksha (Pulse Diagnosis) and Prakriti analysis to understand your unique body constitution and subtle imbalances."
    },
    {
      icon: <Map className="w-6 h-6" />,
      title: "Dharma-Aligned Roadmap",
      desc: "A personalized transformation plan aligned with the five elements and your specific Dosha requirements for deep healing."
    },
    {
      icon: <Compass className="w-6 h-6" />,
      title: "Sacred Discipline",
      desc: "Guided implementation of Ayurveda, Naturopathy, and Yoga to purify your mind and strengthen your Prana every day."
    },
    {
      icon: <Star className="w-6 h-6" />,
      title: "The Happy Life",
      desc: "Transition into a state of holistic health where you live in harmony with nature's laws, free from chronic conditions."
    }
  ];

  return (
    <div className="overflow-hidden">
      {/* How It Works Section */}
      <section id="process" className="section-padding bg-luxury-charcoal text-white relative">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-24">
            <span className="text-luxury-gold text-xs font-semibold tracking-[0.3em] uppercase mb-4 block">The Process</span>
            <h2 className="text-4xl md:text-5xl font-serif text-white mb-6">Your Journey to <span className="text-luxury-gold italic">Metabolic Freedom.</span></h2>
          </div>

          <div className="relative">
            {/* Timeline Line */}
            <div className="absolute top-0 left-1/2 w-px h-full bg-white/10 hidden lg:block" />
            
            <div className="space-y-12 lg:space-y-24">
              {steps.map((step, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, x: idx % 2 === 0 ? -50 : 50 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  className={`flex flex-col lg:flex-row items-center gap-12 lg:gap-24 ${idx % 2 !== 0 ? 'lg:flex-row-reverse' : ''}`}
                >
                  <div className="flex-1 text-center lg:text-left">
                    <div className="w-16 h-16 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center mb-8 mx-auto lg:mx-0 text-luxury-gold">
                      {step.icon}
                    </div>
                    <h3 className="text-2xl font-serif mb-4 text-white">{step.title}</h3>
                    <p className="text-white/40 max-w-md mx-auto lg:mx-0 leading-relaxed">{step.desc}</p>
                  </div>
                  
                  <div className="w-12 h-12 rounded-full bg-luxury-gold flex items-center justify-center relative z-10 shadow-xl shadow-luxury-gold/20 hidden lg:flex">
                    <span className="text-luxury-charcoal font-bold">{idx + 1}</span>
                  </div>
                  
                  <div className="flex-1 hidden lg:block" />
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Program Offer (Pricing) */}
      <section className="section-padding bg-white relative overflow-hidden">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-luxury-gold/5 blur-[120px] rounded-full" />
        
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-5xl font-serif text-luxury-charcoal mb-6">Invest in Your Longevity</h2>
            <p className="text-luxury-charcoal/50 max-w-2xl mx-auto">Join our premium 12-week lifestyle transformation system.</p>
          </div>

          <div className="max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              className="glass-card bg-white p-12 md:p-16 rounded-[3rem] shadow-2xl relative border-luxury-charcoal/5"
            >
              <div className="absolute top-8 right-8 px-6 py-2 bg-luxury-charcoal text-white rounded-full text-xs font-bold uppercase tracking-widest">
                Recommended
              </div>
              
              <div className="grid md:grid-cols-2 gap-16 items-center">
                <div>
                  <h3 className="text-3xl font-serif text-luxury-charcoal mb-2">The Premium System</h3>
                  <div className="flex items-baseline gap-2 mb-8">
                    <span className="text-4xl font-bold text-luxury-charcoal">$2,499</span>
                    <span className="text-luxury-charcoal/40 text-sm">/ 12-Week Program</span>
                  </div>
                  <div className="space-y-4">
                    {[
                      "Nadi Pareeksha & Prakriti Analysis",
                      "Personalized Ayurvedic Nutrition",
                      "Customized Yogic Discipline",
                      "Naturopathic Detoxification",
                      "Daily Mind-Prana Coaching",
                      "Nature Wisdom Integration"
                    ].map((feature) => (
                      <div key={feature} className="flex items-center gap-3">
                        <div className="w-5 h-5 rounded-full bg-luxury-gold/10 flex items-center justify-center">
                          <Check className="w-3 h-3 text-luxury-gold" />
                        </div>
                        <span className="text-sm text-luxury-charcoal/70">{feature}</span>
                      </div>
                    ))}
                  </div>
                </div>
                
                <div className="bg-luxury-offwhite p-10 rounded-[2rem] text-center">
                  <p className="text-sm font-bold text-luxury-charcoal/40 uppercase tracking-widest mb-6">Ready to Start?</p>
                  <button 
                    onClick={onEnroll}
                    className="luxury-button w-full"
                  >
                    Enroll Now
                  </button>
                  <p className="text-[10px] text-luxury-charcoal/40 uppercase leading-relaxed">
                    Limited intake each month to ensure personalized care for every member.
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default HowItWorks;
