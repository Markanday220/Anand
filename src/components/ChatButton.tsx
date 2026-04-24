import React from 'react';
import { motion } from 'framer-motion';
import { MessageCircle } from 'lucide-react';

const ChatButton: React.FC = () => {
  const whatsappNumber = "+919876543210"; // Placeholder number
  const message = encodeURIComponent("Hello! I'm interested in learning more about the Anandbodh lifestyle disease reversal program.");
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${message}`;

  return (
    <motion.a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ opacity: 0, scale: 0.8, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      className="fixed bottom-24 right-6 md:bottom-8 md:right-8 z-[90] flex items-center gap-3 bg-green-500 text-white px-6 py-4 rounded-full shadow-2xl hover:bg-green-600 transition-all duration-300 group"
    >
      <div className="relative">
        <MessageCircle className="w-6 h-6 fill-current" />
        <span className="absolute -top-1 -right-1 w-3 h-3 bg-white rounded-full animate-ping opacity-75" />
        <span className="absolute -top-1 -right-1 w-3 h-3 bg-white rounded-full" />
      </div>
      <span className="font-bold tracking-tight">Chat Now</span>
      
      {/* Tooltip-like effect on hover */}
      <div className="absolute right-0 bottom-full mb-4 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none">
        <div className="bg-luxury-charcoal text-white text-[10px] uppercase tracking-widest font-bold px-4 py-2 rounded-xl whitespace-nowrap shadow-xl">
          Speak with our experts
        </div>
        <div className="w-2 h-2 bg-luxury-charcoal rotate-45 mx-auto -mt-1" />
      </div>
    </motion.a>
  );
};

export default ChatButton;
