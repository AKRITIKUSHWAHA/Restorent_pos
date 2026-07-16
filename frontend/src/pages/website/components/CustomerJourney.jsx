import React from 'react';
import { motion } from 'framer-motion';
import { UserPlus, Settings, BarChart3, TrendingUp } from 'lucide-react';

const steps = [
  { step: '01', icon: UserPlus, title: 'Create Your Restaurant Account', description: 'Sign up and create your restaurant profile within minutes. Your private dashboard is ready instantly.' },
  { step: '02', icon: Settings, title: 'Set Up Your Restaurant', description: 'Add menu items, categories, tables, staff members, and complete restaurant information with ease.' },
  { step: '03', icon: BarChart3, title: 'Manage Daily Operations', description: 'Handle dine-in and takeaway orders, generate bills, manage inventory and staff — all from one screen.' },
  { step: '04', icon: TrendingUp, title: 'Grow Your Business', description: 'Track sales, analyze performance, review reports, and improve customer experience effortlessly.' },
];

const CustomerJourney = () => (
  <section id="customer-journey" className="py-16 md:py-24 relative overflow-hidden bg-slate-950/50">
    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[70%] h-[40%] bg-indigo-600/5 blur-[140px] rounded-full -z-10" />
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center mb-12 md:mb-20">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-indigo-950/50 border border-indigo-500/20 text-indigo-400 text-[10px] font-black uppercase tracking-[0.2em] mb-6">
            Your Journey
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-7xl font-black text-white mb-6 leading-tight tracking-tight">
            How It Works
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto text-lg leading-relaxed">
            Get your restaurant up and running in under 10 minutes.
          </p>
        </motion.div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 relative z-10">
        {steps.map((s, i) => (
          <motion.div key={s.step}
            className="flex flex-col items-center text-center group"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.15, duration: 0.6 }}
            viewport={{ once: true }}>
            <div className="relative mb-8">
              <div className="absolute inset-0 rounded-full blur-2xl opacity-0 group-hover:opacity-60 transition-opacity duration-700" style={{ background: `radial-gradient(circle, ${s.icon === UserPlus ? 'rgba(99,102,241,0.3)' : s.icon === Settings ? 'rgba(139,92,246,0.3)' : s.icon === BarChart3 ? 'rgba(6,182,212,0.3)' : 'rgba(16,185,129,0.3)'} , transparent)` }} />
              <div className={`w-24 h-24 rounded-full bg-gradient-to-br ${s.icon === UserPlus ? 'from-indigo-600 to-indigo-400' : s.icon === Settings ? 'from-purple-600 to-purple-400' : s.icon === BarChart3 ? 'from-cyan-600 to-cyan-400' : 'from-emerald-600 to-emerald-400'} flex items-center justify-center shadow-2xl relative z-10 group-hover:scale-110 transition-transform duration-500`}>
                <s.icon size={36} className="text-white" />
              </div>
              <div className={`absolute -top-2 -right-2 w-7 h-7 rounded-full border ${
                (s.icon === UserPlus && 'bg-indigo-500/10 text-indigo-400 border-indigo-500/20') ||
                (s.icon === Settings && 'bg-purple-500/10 text-purple-400 border-purple-500/20') ||
                (s.icon === BarChart3 && 'bg-cyan-500/10 text-cyan-400 border-cyan-500/20') ||
                'bg-emerald-500/10 text-emerald-400 border-emerald-500/20'
              } text-[10px] font-black flex items-center justify-center z-20`}>
                {s.step}
              </div>
            </div>
            <h3 className="text-lg font-bold text-white mb-3 leading-tight">{s.title}</h3>
            <p className="text-slate-500 text-sm leading-relaxed group-hover:text-slate-300 transition-colors font-medium">{s.description}</p>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default CustomerJourney;
