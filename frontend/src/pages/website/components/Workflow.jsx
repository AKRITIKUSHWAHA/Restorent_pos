import React from 'react';
import { motion } from 'framer-motion';
import { UserPlus, Settings, BarChart3, TrendingUp } from 'lucide-react';

const steps = [
  {
    step: '01', icon: UserPlus, title: 'Create Your Restaurant Account',
    description: 'Sign up and create your restaurant profile within minutes. Your private dashboard is ready instantly.',
    color: 'from-indigo-600 to-indigo-400', glow: 'rgba(99,102,241,0.3)', border: 'border-indigo-500/20', badge: 'bg-indigo-500/10 text-indigo-400',
  },
  {
    step: '02', icon: Settings, title: 'Set Up Your Restaurant',
    description: 'Add menu items, categories, tables, staff members, and complete restaurant information with ease.',
    color: 'from-purple-600 to-purple-400', glow: 'rgba(139,92,246,0.3)', border: 'border-purple-500/20', badge: 'bg-purple-500/10 text-purple-400',
  },
  {
    step: '03', icon: BarChart3, title: 'Manage Daily Operations',
    description: 'Handle dine-in and takeaway orders, generate bills, manage inventory and staff — all from one screen.',
    color: 'from-cyan-600 to-cyan-400', glow: 'rgba(6,182,212,0.3)', border: 'border-cyan-500/20', badge: 'bg-cyan-500/10 text-cyan-400',
  },
  {
    step: '04', icon: TrendingUp, title: 'Grow Your Business',
    description: 'Track sales, analyze performance, review reports, and improve customer experience effortlessly.',
    color: 'from-emerald-600 to-emerald-400', glow: 'rgba(16,185,129,0.3)', border: 'border-emerald-500/20', badge: 'bg-emerald-500/10 text-emerald-400',
  },
];

const Workflow = () => (
  <section id="workflow" className="py-20 md:py-28 relative overflow-hidden bg-slate-950/50">
    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[70%] h-[50%] bg-indigo-600/5 blur-[160px] rounded-full -z-10" />
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center mb-16">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-indigo-950/50 border border-indigo-500/20 text-indigo-400 text-[10px] font-black uppercase tracking-[0.2em] mb-6 shadow-lg">
            Simple 4-Step Process
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-7xl font-black text-white mb-6 leading-tight tracking-tight">
            How It <span className="text-gradient">Works</span>
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto text-lg leading-relaxed">
            Get your restaurant fully operational in under 10 minutes. No technical knowledge required.
          </p>
        </motion.div>
      </div>

      <div className="relative">
        {/* Timeline line */}
        <div className="absolute top-[4.5rem] left-[12%] right-[12%] h-px hidden lg:block overflow-hidden">
          <div className="w-full h-full bg-gradient-to-r from-indigo-600 via-purple-500 via-cyan-500 to-emerald-500 opacity-30" />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 relative z-10">
          {steps.map((step, index) => (
            <motion.div
              key={step.step}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.15, duration: 0.6 }}
              viewport={{ once: true }}
              className="flex flex-col items-center text-center group"
            >
              <div className="relative mb-8">
                <div className="absolute inset-0 rounded-full blur-2xl opacity-0 group-hover:opacity-60 transition-opacity duration-700" style={{ background: `radial-gradient(circle, ${step.glow}, transparent)` }} />
                <div className={`w-24 h-24 rounded-full bg-gradient-to-br ${step.color} flex items-center justify-center shadow-2xl relative z-10 group-hover:scale-110 transition-transform duration-500`}>
                  <step.icon size={36} className="text-white" />
                </div>
                <div className={`absolute -top-2 -right-2 w-7 h-7 rounded-full ${step.badge} border ${step.border} text-[10px] font-black flex items-center justify-center z-20`}>
                  {step.step}
                </div>
              </div>
              <div className="glass-card !p-6 rounded-[20px] border border-white/5 group-hover:border-white/15 transition-all duration-500 w-full min-h-[160px]">
                <h3 className="text-lg font-bold text-white mb-3 leading-tight">{step.title}</h3>
                <p className="text-slate-500 text-sm leading-relaxed group-hover:text-slate-300 transition-colors font-medium">{step.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  </section>
);

export default Workflow;
