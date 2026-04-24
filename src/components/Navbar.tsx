import React, { useState, useEffect } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';
import logo from '../AnandBodhLogo.png';

interface NavbarProps {
  onEnroll: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ onEnroll }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
      isScrolled ? 'bg-white/80 backdrop-blur-md shadow-sm py-4' : 'bg-transparent py-6'
    }`}>
      <motion.div 
        className="fixed top-0 left-0 right-0 h-1 bg-luxury-gold origin-left z-[60]"
        style={{ scaleX }}
      />
      
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex justify-between items-center">
        <div className="flex items-center">
          <img 
            src={logo}
            alt="Anandbodh Logo" 
            className="h-12 w-auto object-contain"
            onError={(e) => {
              // Fallback if image is missing: show text logo
              const target = e.target as HTMLImageElement;
              target.style.display = 'none';
              const fallback = target.nextElementSibling as HTMLElement;
              if (fallback) fallback.style.display = 'flex';
            }}
          />
          <div className="hidden items-center gap-3" style={{ display: 'none' }}>
            <div className="w-10 h-10 bg-luxury-charcoal rounded-full flex items-center justify-center">
              <span className="text-white font-bold text-sm">A</span>
            </div>
            <span className="text-xl font-serif font-bold tracking-tight text-luxury-charcoal">ANANDBODH</span>
          </div>
        </div>
        
        <div className="hidden md:flex items-center gap-8">
          <a href="#method" className="text-sm font-medium text-luxury-charcoal/70 hover:text-luxury-charcoal transition-colors">Method</a>
          <a href="#results" className="text-sm font-medium text-luxury-charcoal/70 hover:text-luxury-charcoal transition-colors">Results</a>
          <a href="#process" className="text-sm font-medium text-luxury-charcoal/70 hover:text-luxury-charcoal transition-colors">Process</a>
          <button 
            onClick={onEnroll}
            className="px-6 py-2 bg-luxury-charcoal text-white rounded-full text-sm font-medium hover:bg-luxury-charcoal/90 transition-all"
          >
            Enroll Now
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
