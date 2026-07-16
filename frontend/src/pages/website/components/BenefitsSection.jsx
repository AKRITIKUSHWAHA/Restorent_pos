import React from 'react';
import { motion } from 'framer-motion';
import { Star, CheckCircle } from 'lucide-react';

const benefits = [
  { title: 'All-In-One Platform', description: 'Orders, billing, inventory, staff, and analytics in one place.', icon: Star },
  { title: 'Private & Secure', description: 'Your restaurant data is completely private and secure.', icon: CheckCircle },
  { title: 'Easy Setup', description: 'Start managing your restaurant in minutes with no technical knowledge.', icon: Star },
];

const BenefitsSection = () => (
  <section id="benefits" className="py-20 md:py-28 relative bg-slate-950/30">
    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[70%] h-[40%] bg-indigo-600/5 blur-[140px] rounded-full -z-10" />
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center mb-16">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-indigo-950/50 border border-indigo-500/20 text-indigo-400 text-[10px] font-black uppercase tracking-[0.2em] mb-6">
            Why Choose Us
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-7xl font-black text-white mb-6 leading-tight tracking-tight">
            Benefits for Restaurant Owners
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto text-lg leading-relaxed">
            Everything you need to run a modern restaurant, built with privacy and simplicity in mind.
          </p>
        </motion.div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {benefits.map((b, i) => (
          <motion.div key={i} className="glass-card !p-8 group hover:scale-105 transition-transform" initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }}>
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-indigo-600 to-purple-600 flex items-center justify-center mb-6 shadow-xl">
              <b.icon size={28} className="text-white" />
            </div>
            <h3 className="text-xl font-bold text-white mb-3">{b.title}</h3>
            <p className="text-slate-400 text-sm leading-relaxed">{b.description}</p>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default BenefitsSection;
