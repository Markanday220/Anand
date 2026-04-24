import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Problem from './components/Problem';
import Pillars from './components/Pillars';
import Authority from './components/Authority';
import Healthspan from './components/Healthspan';
import VideoProof from './components/VideoProof';
import HowItWorks from './components/HowItWorks';
import Footer from './components/Footer';
import EnrollModal from './components/EnrollModal';

const App: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const openModal = () => setIsModalOpen(true);
  const closeModal = () => setIsModalOpen(false);

  return (
    <div className="relative min-h-screen bg-white">
      <Navbar onEnroll={openModal} />
      <main>
        <Hero onEnroll={openModal} />
        <Problem />
        <Pillars />
        <Authority />
        <Healthspan />
        <VideoProof />
        <HowItWorks onEnroll={openModal} />
      </main>
      <Footer onEnroll={openModal} />
      
      {/* Sticky CTA for mobile */}
      <div className="fixed bottom-6 left-6 right-6 z-40 md:hidden">
        <button 
          onClick={openModal}
          className="luxury-button w-full shadow-2xl"
        >
          Enroll Now
        </button>
      </div>

      <EnrollModal isOpen={isModalOpen} onClose={closeModal} />
    </div>
  );
};

export default App;
