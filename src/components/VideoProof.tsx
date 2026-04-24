import React from 'react';
import { motion } from 'framer-motion';
import { Play, Quote } from 'lucide-react';

const VideoProof: React.FC = () => {
  const testimonials = [
    {
      name: "Bryan Arnoldy",
      role: "Scoot, Inc. Entrepreneur",
      story: "I believe in lifelong learning, and AnandBodh has been an incredible place to gain knowledge from experts. The experience has been truly fantastic, and I highly recommend it to all my friends!",
      image: "https://i.pravatar.cc/150?u=bryan"
    },
    {
      name: "Joshua William",
      role: "Data Scientist, Google",
      story: "My goal has always been to lead a healthier, more balanced life. Thanks to AnandBodh, I’m now closer than ever to achieving my wellness and personal growth goals!",
      image: "https://i.pravatar.cc/150?u=joshua"
    },
    {
      name: "George Scoot",
      role: "Manager, CocaCola",
      story: "AnandBodh offers incredible wellness programs and resources at great value. The experts are knowledgeable, engaging, and always supportive. I look forward to being a part of this community for years.",
      image: "https://i.pravatar.cc/150?u=george"
    }
  ];

  return (
    <div className="overflow-hidden">
      {/* Video Proof Section */}
      <section className="bg-luxury-charcoal section-padding relative">
        <div className="absolute inset-0 bg-gradient-to-b from-luxury-charcoal via-luxury-charcoal/90 to-luxury-charcoal" />
        
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="text-center mb-20">
            <span className="text-luxury-gold text-xs font-semibold tracking-[0.3em] uppercase mb-4 block">Visual Evidence</span>
            <h2 className="text-4xl md:text-5xl font-serif text-white mb-6">Real Science. <span className="text-luxury-gold italic">Real Results.</span></h2>
          </div>

          <div className="grid md:grid-cols-2 gap-12">
            {[
              { title: "How I Reduced My Sugar Levels", thumbnail: "https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&q=80&w=1000" },
              { title: "Understanding Metabolic Health", thumbnail: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80&w=1000" }
            ].map((video, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                className="group relative rounded-[2rem] overflow-hidden aspect-video shadow-2xl cursor-pointer"
              >
                <img 
                  src={video.thumbnail} 
                  alt={video.title} 
                  className="w-full h-full object-cover grayscale-[0.3] group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors" />
                <div className="absolute inset-0 flex flex-col items-center justify-center p-8 text-center">
                  <div className="w-20 h-20 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center group-hover:bg-luxury-gold group-hover:text-luxury-charcoal transition-all duration-300">
                    <Play className="w-8 h-8 fill-current" />
                  </div>
                  <h3 className="text-white text-xl font-medium mt-6 group-hover:translate-y-[-10px] transition-transform">{video.title}</h3>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Transformation Stories */}
      <section id="results" className="section-padding bg-white relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-luxury-offwhite/50 -z-10 skew-x-[-15deg] translate-x-1/2" />
        
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row items-end justify-between mb-20 gap-8">
            <div className="max-w-xl">
              <h2 className="text-4xl md:text-5xl font-serif text-luxury-charcoal mb-6 leading-tight">Transformation Stories</h2>
              <p className="text-luxury-charcoal/60">We’ve helped hundreds of people reverse their chronic conditions and rediscover what it means to be truly healthy.</p>
            </div>
            <div className="hidden md:flex gap-4">
              <button className="w-14 h-14 rounded-full border border-luxury-charcoal/10 flex items-center justify-center hover:bg-luxury-charcoal hover:text-white transition-all">←</button>
              <button className="w-14 h-14 rounded-full border border-luxury-charcoal/10 flex items-center justify-center hover:bg-luxury-charcoal hover:text-white transition-all">→</button>
            </div>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {testimonials.map((t, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                className="glass-card bg-white p-10 rounded-[2.5rem] shadow-xl relative group hover:shadow-2xl transition-all"
              >
                <Quote className="absolute top-8 right-8 w-10 h-10 text-luxury-charcoal/5 group-hover:text-luxury-gold/20 transition-colors" />
                <div className="flex items-center gap-5 mb-8">
                  <div className="w-16 h-16 rounded-2xl overflow-hidden shadow-lg grayscale group-hover:grayscale-0 transition-all duration-500">
                    <img src={t.image} alt={t.name} className="w-full h-full object-cover" />
                  </div>
                  <div>
                    <h4 className="text-lg font-bold text-luxury-charcoal">{t.name}</h4>
                    <p className="text-[10px] font-bold text-luxury-gold uppercase tracking-widest">{t.role}</p>
                  </div>
                </div>
                <p className="text-luxury-charcoal/70 leading-relaxed italic">
                  "{t.story}"
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default VideoProof;
