import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, Quote, ChevronLeft, ChevronRight } from 'lucide-react';

const testimonials = [
  { name: 'Arjun Mehta', role: 'Owner, The Spice Garden', content: 'Managing orders, billing, and sales became effortless after using this software. I can see everything happening in my restaurant from one screen.', rating: 5, avatar: 'https://i.pravatar.cc/150?u=arjun-mehta' },
  { name: 'Priya Sharma', role: 'Manager, Coastal Kitchen Bistro', content: 'The staff management and daily reporting features saved us hours every week. Our kitchen is more organised and billing errors dropped to zero.', rating: 5, avatar: 'https://i.pravatar.cc/150?u=priya-sharma' },
  { name: 'Rajan Verma', role: 'Owner, Verma Family Diner', content: "Setting up our menu, tables, and staff took less than 20 minutes. Now I track my restaurant's sales every day from my phone. Highly recommended.", rating: 5, avatar: 'https://i.pravatar.cc/150?u=rajan-verma' },
  { name: 'Nisha Kapoor', role: 'Director, Kapoor Food Group', content: "We run 3 outlets and each one has its own private workspace. Nobody can see each other's data. That security and simplicity is why we chose Kiaan.", rating: 5, avatar: 'https://i.pravatar.cc/150?u=nisha-kapoor' },
];

const Testimonials = () => {
  const [index, setIndex] = useState(0);
  const next = () => setIndex((prev) => (prev + 1) % testimonials.length);
  const prev = () => setIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  useEffect(() => { const t = setInterval(next, 5500); return () => clearInterval(t); }, []);

  return (
    <section id="testimonials" className="py-20 md:py-28 overflow-hidden relative">
      <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 h-96 bg-gradient-to-r from-indigo-600/5 via-purple-600/8 to-cyan-600/5 blur-3xl -z-10" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-indigo-950/50 border border-indigo-500/20 text-indigo-400 text-[10px] font-black uppercase tracking-[0.2em] mb-6">
              Real Success Stories
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black text-white mb-6 leading-tight tracking-tight">
              Loved By <span className="text-gradient">Restaurant Owners</span>
            </h2>
            <p className="text-slate-400 max-w-2xl mx-auto text-lg">
              See how restaurant owners across the country are growing their businesses with Kiaan Technology.
            </p>
          </motion.div>
        </div>

        <div className="relative max-w-4xl mx-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={index}
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -30 }}
              transition={{ duration: 0.45, ease: 'easeInOut' }}
              className="glass-card !p-6 sm:!p-10 md:!p-14 relative border-white/8"
            >
              <div className="absolute top-8 right-10 text-indigo-500/10"><Quote size={90} /></div>
              <div className="flex gap-1.5 mb-8">
                {[...Array(testimonials[index].rating)].map((_, i) => <Star key={i} size={20} className="fill-amber-400 text-amber-400" />)}
              </div>
              <p className="text-lg sm:text-2xl md:text-3xl text-white mb-8 md:mb-10 italic font-medium leading-relaxed relative z-10 min-h-[80px] md:min-h-[100px]">
                "{testimonials[index].content}"
              </p>
              <div className="flex items-center justify-between mt-auto pt-8 border-t border-white/5">
                <div className="flex items-center gap-5">
                  <img src={testimonials[index].avatar} alt={testimonials[index].name} className="w-14 h-14 rounded-full border-2 border-indigo-500/30" />
                  <div>
                    <h4 className="text-lg font-bold text-white">{testimonials[index].name}</h4>
                    <p className="text-xs font-bold text-slate-500 uppercase tracking-widest mt-0.5">{testimonials[index].role}</p>
                  </div>
                </div>
                <div className="flex gap-3">
                  <button onClick={prev} className="p-3 glass rounded-2xl text-slate-400 hover:text-white transition-all active:scale-90"><ChevronLeft size={20} /></button>
                  <button onClick={next} className="p-3 glass rounded-2xl text-slate-400 hover:text-white transition-all active:scale-90"><ChevronRight size={20} /></button>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
          <div className="flex justify-center gap-2 mt-8">
            {testimonials.map((_, i) => (
              <button key={i} onClick={() => setIndex(i)} className={`h-2 rounded-full transition-all duration-300 ${i === index ? 'w-8 bg-indigo-500' : 'w-2 bg-slate-700 hover:bg-slate-500'}`} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
