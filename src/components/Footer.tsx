import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Instagram, Linkedin, Twitter, Facebook } from 'lucide-react';
import logo from '../AnandBodhLogo.png';

interface FooterProps {
  onEnroll: () => void;
}

const Footer: React.FC<FooterProps> = ({ onEnroll }) => {
  return (
    <div className="overflow-hidden">
      {/* Trust + Disclaimer Section */}
      <section className="section-padding bg-luxury-offwhite text-luxury-charcoal/40 text-center border-t border-luxury-charcoal/5">
        <div className="max-w-4xl mx-auto px-6">
          <p className="text-xs uppercase tracking-widest font-bold mb-8">Medical Disclaimer</p>
          <p className="text-sm leading-relaxed italic mb-12">
            "Results may vary and depend on your starting point, goals, and effort. The information provided on this website is for educational purposes only and is not intended as a substitute for medical advice from a physician or other healthcare professional. You should not use the information on this website for diagnosing or treating a health problem or disease, or prescribing any medication or other treatment."
          </p>
          <div className="flex flex-wrap justify-center gap-x-12 gap-y-6 grayscale opacity-30 hover:opacity-100 hover:grayscale-0 transition-all duration-700">
            {['HIPAA Compliant', 'FDA Approved Strategy', 'GDPR Secure', 'Science First'].map((badge) => (
              <span key={badge} className="text-[10px] font-bold uppercase tracking-[0.2em]">{badge}</span>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="section-padding relative min-h-[60vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1502082553048-f009c37129b9?auto=format&fit=crop&q=80&w=2000" 
            alt="Nature Calm" 
            className="w-full h-full object-cover grayscale-[0.5] opacity-20"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-white via-transparent to-white" />
        </div>

        <div className="relative z-10 text-center max-w-4xl mx-auto px-6">
          <motion.h2 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-5xl md:text-7xl font-serif text-luxury-charcoal mb-8 leading-tight"
          >
            Take Control of <span className="text-luxury-gold italic">Your Health Today.</span>
          </motion.h2>
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
          >
            <button 
              onClick={onEnroll}
              className="luxury-button flex items-center gap-3 mx-auto group text-lg px-12 py-6"
            >
              Start Your Transformation
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </button>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-20 px-6 md:px-12 border-t border-luxury-charcoal/5 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-4 gap-16 mb-20">
            <div className="col-span-1 md:col-span-2">
              <div className="flex items-center mb-8">
                <img 
                  src={logo} 
                  alt="Anandbodh Logo" 
                  className="h-16 w-auto object-contain"
                  onError={(e) => {
                    const target = e.target as HTMLImageElement;
                    target.style.display = 'none';
                    const fallback = target.nextElementSibling as HTMLElement;
                    if (fallback) fallback.style.display = 'flex';
                  }}
                />
                <div className="hidden items-center gap-3" style={{ display: 'none' }}>
                  <div className="w-12 h-12 bg-luxury-charcoal rounded-full flex items-center justify-center">
                    <span className="text-white font-bold text-base">A</span>
                  </div>
                  <span className="text-2xl font-serif font-bold tracking-tight text-luxury-charcoal">ANANDBODH</span>
                </div>
              </div>
              <p className="text-luxury-charcoal/50 max-w-sm mb-8 leading-relaxed">
                Empowering individuals to reclaim their health through the sacred discipline of Ayurveda, Naturopathy, and Yoga. Founded by Master Shivachittam.
              </p>
              <div className="flex gap-4">
                {[Instagram, Linkedin, Twitter, Facebook].map((Icon, i) => (
                  <a key={i} href="#" className="w-10 h-10 rounded-full border border-luxury-charcoal/10 flex items-center justify-center hover:bg-luxury-charcoal hover:text-white transition-all">
                    <Icon className="w-4 h-4" />
                  </a>
                ))}
              </div>
            </div>

            <div>
              <h4 className="text-sm font-bold uppercase tracking-widest mb-8 text-luxury-charcoal">Program</h4>
              <ul className="space-y-4">
                {['Method', 'Results', 'Process', 'Pricing'].map((item) => (
                  <li key={item}><a href={`#${item.toLowerCase()}`} className="text-sm text-luxury-charcoal/50 hover:text-luxury-charcoal transition-colors">{item}</a></li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-sm font-bold uppercase tracking-widest mb-8 text-luxury-charcoal">Company</h4>
              <ul className="space-y-4">
                {['About Us', 'Contact', 'Privacy Policy', 'Terms of Service'].map((item) => (
                  <li key={item}><a href="#" className="text-sm text-luxury-charcoal/50 hover:text-luxury-charcoal transition-colors">{item}</a></li>
                ))}
              </ul>
            </div>
          </div>

          <div className="pt-8 border-t border-luxury-charcoal/5 flex flex-col md:flex-row justify-between items-center gap-6">
            <p className="text-[10px] text-luxury-charcoal/70 uppercase tracking-widest font-medium">
              © 2026 ANAND WELLNESS. ALL RIGHTS RESERVED.
            </p>
            
            <div className="flex flex-col md:flex-row items-center gap-8">
              {/* Credit Section */}
              <div className="inline-flex items-center gap-1.5 rounded-md px-2 py-1 border border-luxury-charcoal/10 bg-luxury-charcoal/5 shadow-sm hover:shadow-md hover:bg-luxury-charcoal/10 transition-all duration-300">
                <a
                  href="https://fabulousmedia.in"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded p-0.5 opacity-90 hover:opacity-100 transition-opacity flex items-center justify-center hover:scale-110 transition-transform"
                  aria-label="FabulousMedia"
                >
                  <img
                    src="https://play.fabulousmedia.in/sitecredit/images/fabulousmedia.svg"
                    alt="FabulousMedia"
                    className="h-3 w-auto"
                    loading="lazy"
                    width="80"
                    height="12"
                  />
                </a>
                <div className="h-3 w-px bg-luxury-charcoal/20 transition-colors duration-300"></div>
                <a
                  href="https://gocommercially.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded p-0.5 opacity-90 hover:opacity-100 transition-opacity flex items-center justify-center hover:scale-110 transition-transform"
                  aria-label="GoCommercially"
                >
                  <img
                    src="https://play.fabulousmedia.in/sitecredit/images/gocommercially.svg"
                    alt="GoCommercially"
                    className="h-3 w-auto"
                    loading="lazy"
                    width="80"
                    height="12"
                  />
                </a>
              </div>

              <div className="flex gap-8">
                <p className="text-[10px] text-luxury-charcoal/70 uppercase tracking-widest cursor-pointer hover:text-luxury-charcoal transition-colors font-medium">Cookies</p>
                <p className="text-[10px] text-luxury-charcoal/70 uppercase tracking-widest cursor-pointer hover:text-luxury-charcoal transition-colors font-medium">Security</p>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Footer;
