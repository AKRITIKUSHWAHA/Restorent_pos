import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ChevronRight, Play } from 'lucide-react';
import DashboardPreview from './DashboardPreview';

const HeroSection = ({ onBookDemoClick }) => (
  <section className="relative pt-28 pb-12 md:pt-44 md:pb-32 overflow-hidden mesh-gradient">
    {/* Glow Blobs */}
    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full -z-10 overflow-hidden">
      <motion.div
        animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.5, 0.3], x: [0, 50, 0] }}
        transition={{ duration: 10, repeat: Infinity }}
        className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-indigo-600/30 blur-[140px] rounded-full"
      />
      <motion.div
        animate={{ scale: [1, 1.3, 1], opacity: [0.2, 0.4, 0.2], y: [0, -50, 0] }}
        transition={{ duration: 8, repeat: Infinity, delay: 1 }}
        className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-cyan-600/20 blur-[140px] rounded-full"
      />
      <div className="absolute top-1/4 right-1/4 w-[30%] h-[30%] bg-purple-600/15 blur-[120px] rounded-full" />
    </div>

    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* Headline */}
      <div className="text-center max-w-5xl mx-auto mb-10 md:mb-16">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-slate-900/50 border border-white/10 text-slate-300 text-[10px] font-black uppercase tracking-[0.2em] mb-10 shadow-xl">
            <span className="w-2 h-2 rounded-full bg-indigo-500 animate-pulse" />
            Smarter Restaurant Operations
          </div>
          <h1 className="text-4xl sm:text-5xl md:text-7xl font-black text-white mb-6 leading-[1.05] md:leading-[0.95] tracking-tight">
            Manage Your Entire Restaurant From One Smart Platform
          </h1>
          <p className="text-lg md:text-xl text-slate-400 mb-8 max-w-3xl mx-auto leading-relaxed font-medium">
            Handle orders, billing, menu management, inventory, staff, and sales reports without spreadsheets or manual work.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
            <Link
              to="/signup"
              className="btn-primary !bg-gradient-to-r !from-indigo-600 !via-indigo-500 !to-purple-600 !px-10 !py-5 !text-base group"
            >
              Start 10-Day Free Trial <ChevronRight size={22} className="group-hover:translate-x-1 transition-transform" />
            </Link>
            <button
              onClick={onBookDemoClick}
              className="btn-secondary !px-10 !py-5 !text-base flex items-center gap-3 cursor-pointer"
            >
              <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center">
                <Play size={14} fill="currentColor" />
              </div>
              Book Live Demo
            </button>
          </div>
        </motion.div>
      </div>

      {/* Dashboard Preview */}
      <DashboardPreview />
    </div>
  </section>
);

export default HeroSection;
