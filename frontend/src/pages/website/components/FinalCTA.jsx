import React from 'react';
import { motion } from 'framer-motion';
import { ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const FinalCTA = () => (
  <section id="final-cta" className="py-20 md:py-28 relative bg-slate-950/30">
    <div className="absolute inset-0 bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 opacity-20" />
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="glass-card !p-6 sm:!p-10 md:!p-12 rounded-[2rem] border border-white/5"
      >
        <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-black text-white mb-6">
          Ready to Transform Your Restaurant?
        </h2>
        <p className="text-lg text-slate-400 mb-8 max-w-2xl mx-auto">
          Join countless restaurant owners who have streamlined operations, increased revenue, and enjoyed peace of mind with private, secure software.
        </p>
        <Link
          to="/signup"
          className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-bold rounded-full hover:opacity-90 transition"
        >
          Start Your Free Trial <ChevronRight size={18} className="ml-1" />
        </Link>
      </motion.div>
    </div>
  </section>
);

export default FinalCTA;
