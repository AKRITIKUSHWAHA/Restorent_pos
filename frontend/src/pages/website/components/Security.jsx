import React from 'react';
import { motion } from 'framer-motion';
import { Shield, Lock, EyeOff, Server, Database, CheckCircle } from 'lucide-react';

const trustBadges = [
  { label: 'AES-256 Encryption', desc: 'Bank-grade encryption for all data at rest and in transit.' },
  { label: 'Isolated Workspaces', desc: 'Your database records are strictly separate from other accounts.' },
  { label: 'Automated Backups', desc: 'Hourly encrypted backups keep your restaurant data secure.' },
];

const Security = () => (
  <section id="security" className="py-20 md:py-28 relative overflow-hidden bg-slate-950/40 border-y border-white/5">
    <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-[40%] h-[40%] bg-cyan-600/10 blur-[120px] rounded-full -z-10 animate-pulse" />
    <div className="absolute bottom-0 right-1/4 w-[30%] h-[30%] bg-indigo-600/10 blur-[100px] rounded-full -z-10" />

    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="flex flex-col lg:flex-row items-center gap-10 md:gap-16 lg:gap-24">
        {/* Left content */}
        <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }} className="lg:w-1/2 space-y-8">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-cyan-950/50 border border-cyan-500/20 text-cyan-400 text-[10px] font-black uppercase tracking-[0.2em] shadow-lg">
            <Shield size={12} className="animate-pulse" /> Privacy Guaranteed
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black text-white leading-tight tracking-tight">
            Your Restaurant Data <br /><span className="text-gradient">Stays Private</span>
          </h2>
          <p className="text-slate-400 text-lg md:text-xl leading-relaxed">
            Every restaurant gets its own secure workspace. Your orders, customers, menu items, staff records, and sales data are visible only to you. No other restaurant can access your data.
          </p>
          <div className="space-y-6 pt-4">
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-xl bg-cyan-500/10 border border-cyan-500/20 flex items-center justify-center text-cyan-400 shrink-0 mt-1">
                <Database size={20} />
              </div>
              <div>
                <h4 className="text-white font-bold text-lg">Your Own Private Workspace</h4>
                <p className="text-slate-500 text-sm mt-1">Each restaurant gets its own secure space. Your menu, orders, and sales data are never visible to anyone else.</p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <div className="w-10 h-10 rounded-xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400 shrink-0 mt-1">
                <EyeOff size={20} />
              </div>
              <div>
                <h4 className="text-white font-bold text-lg">Complete Data Separation</h4>
                <p className="text-slate-500 text-sm mt-1">Restaurant A cannot see Restaurant B data. Restaurant B cannot see Restaurant C data. Your business stays yours.</p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Right card */}
        <motion.div initial={{ opacity: 0, scale: 0.95, x: 30 }} whileInView={{ opacity: 1, scale: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.8, delay: 0.2 }} className="lg:w-1/2 w-full">
          <div className="relative group">
            <div className="absolute -inset-1.5 bg-gradient-to-r from-cyan-500 via-blue-500 to-indigo-500 rounded-[2.5rem] blur-xl opacity-20 group-hover:opacity-40 transition duration-1000"></div>
            <div className="glass-card !p-8 rounded-[2rem] border-white/10 bg-slate-900/90 relative z-10 space-y-8">
              <h3 className="text-xl font-bold text-white border-b border-white/5 pb-4 flex items-center justify-between">
                <span>Data Separation Model</span>
                <span className="text-xs font-bold text-cyan-400 uppercase tracking-widest bg-cyan-950/50 border border-cyan-500/20 px-3 py-1 rounded-full">Secure</span>
              </h3>
              <div className="space-y-5">
                <div className="glass !p-4 rounded-2xl border-emerald-500/20 bg-emerald-950/5 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-emerald-500/15 flex items-center justify-center text-emerald-400"><Server size={18} /></div>
                    <div>
                      <div className="text-xs font-bold text-white">Restaurant A Workspace</div>
                      <div className="text-[10px] text-emerald-400 font-bold uppercase tracking-wider mt-0.5">Private & Secure</div>
                    </div>
                  </div>
                  <Lock size={16} className="text-emerald-400" />
                </div>
                <div className="flex items-center justify-between px-6 py-1">
                  <div className="w-1/3 h-px bg-gradient-to-r from-transparent to-red-500/40" />
                  <div className="text-[9px] font-black text-rose-500 uppercase tracking-[0.2em] border border-rose-500/30 rounded-full px-3 py-0.5 bg-rose-950/20">Data Access Blocked</div>
                  <div className="w-1/3 h-px bg-gradient-to-l from-transparent to-red-500/40" />
                </div>
                <div className="glass !p-4 rounded-2xl border-cyan-500/20 bg-cyan-950/5 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-cyan-500/15 flex items-center justify-center text-cyan-400"><Server size={18} /></div>
                    <div>
                      <div className="text-xs font-bold text-white">Restaurant B Workspace</div>
                      <div className="text-[10px] text-cyan-400 font-bold uppercase tracking-wider mt-0.5">Private & Secure</div>
                    </div>
                  </div>
                  <Lock size={16} className="text-cyan-400" />
                </div>
              </div>
              <div className="grid grid-cols-3 gap-4 pt-6 border-t border-white/5">
                {trustBadges.map((badge, idx) => (
                  <div key={idx} className="text-center">
                    <CheckCircle size={16} className="text-cyan-400 mx-auto mb-2" />
                    <div className="text-[10px] font-bold text-white leading-tight">{badge.label}</div>
                    <div className="text-[8px] text-slate-500 mt-1 leading-normal font-medium">{badge.desc}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  </section>
);

export default Security;
