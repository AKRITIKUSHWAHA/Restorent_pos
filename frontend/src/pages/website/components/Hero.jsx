import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ChevronRight, Play, Utensils, Activity, CheckCircle2 } from 'lucide-react';

const Counter = ({ value, label }) => (
  <div className="text-center px-4">
    <div className="text-3xl md:text-5xl font-black text-white mb-2">{value}</div>
    <div className="text-[10px] md:text-xs font-bold text-slate-500 uppercase tracking-[0.2em]">{label}</div>
  </div>
);

const Hero = () => {
  return (
    <section className="relative pt-28 pb-12 md:pt-44 md:pb-32 overflow-hidden mesh-gradient">
      {/* Glow Blobs */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full -z-10 overflow-hidden">
        <motion.div animate={{ scale: [1,1.2,1], opacity: [0.3,0.5,0.3], x: [0,50,0] }} transition={{ duration: 10, repeat: Infinity }} className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-indigo-600/30 blur-[140px] rounded-full" />
        <motion.div animate={{ scale: [1,1.3,1], opacity: [0.2,0.4,0.2], y: [0,-50,0] }} transition={{ duration: 8, repeat: Infinity, delay: 1 }} className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-cyan-600/20 blur-[140px] rounded-full" />
        <div className="absolute top-1/4 right-1/4 w-[30%] h-[30%] bg-purple-600/15 blur-[120px] rounded-full" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Headline */}
        <div className="text-center max-w-5xl mx-auto mb-10 md:mb-16">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, ease: 'easeOut' }}>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-slate-900/50 border border-white/10 text-slate-300 text-[10px] font-black uppercase tracking-[0.2em] mb-10 shadow-xl">
              <span className="w-2 h-2 rounded-full bg-indigo-500 animate-pulse" />
              Smarter Restaurant Operations
            </div>
            <h1 className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-black text-white mb-6 md:mb-10 leading-[1.05] md:leading-[0.95] tracking-tight">
              Run Your Entire Restaurant <br />
              <span className="text-gradient">From One Dashboard</span>
            </h1>
            <p className="text-xl md:text-2xl text-slate-400 mb-12 max-w-3xl mx-auto leading-relaxed font-medium">
              Manage orders, menu items, staff, customers, billing, and sales with one simple Restaurant Management Software.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
              <Link to="/signup" className="btn-primary !bg-gradient-to-r !from-indigo-600 !via-indigo-500 !to-purple-600 !px-10 !py-5 !text-base group">
                Start 10-Day Free Trial <ChevronRight size={22} className="group-hover:translate-x-1 transition-transform" />
              </Link>
              <a href="#contact" className="btn-secondary !px-10 !py-5 !text-base flex items-center gap-3">
                <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center">
                  <Play size={14} fill="currentColor" />
                </div>
                Book Demo
              </a>
            </div>
          </motion.div>
        </div>

        {/* Dashboard Mockup */}
        <motion.div initial={{ opacity: 0, scale: 0.95, y: 50 }} animate={{ opacity: 1, scale: 1, y: 0 }} transition={{ duration: 1, delay: 0.3 }} className="relative max-w-6xl mx-auto">
          <div className="relative group">
            <div className="absolute -inset-1 bg-gradient-to-r from-indigo-600 via-purple-600 to-cyan-600 rounded-[2.5rem] blur opacity-25 group-hover:opacity-50 transition duration-1000"></div>
            <div className="glass-card !p-0 rounded-[2.5rem] border-white/20 overflow-hidden shadow-2xl relative bg-slate-900/95">
              {/* Browser Bar */}
              <div className="bg-slate-950 h-12 border-b border-white/5 flex items-center justify-between px-6">
                <div className="flex gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-rose-500/30" />
                  <div className="w-3 h-3 rounded-full bg-amber-500/30" />
                  <div className="w-3 h-3 rounded-full bg-emerald-500/30" />
                </div>
                <div className="text-[10px] font-bold text-slate-600 uppercase tracking-widest">Kiaan Restaurant Hub — Live Workspace</div>
                <div className="w-12" />
              </div>

              {/* App */}
              <div className="aspect-[16/10] bg-[#0A0F1E] flex text-slate-300 overflow-hidden">
                {/* Sidebar */}
                <div className="w-1/5 bg-slate-950/70 border-r border-white/5 p-4 flex flex-col gap-6 hidden md:flex shrink-0">
                  <div className="flex items-center gap-2 border-b border-white/5 pb-4">
                    <div className="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center text-white"><Utensils size={16} /></div>
                    <div>
                      <div className="text-xs font-black text-white">The Bistro</div>
                      <div className="text-[8px] text-indigo-400 font-bold uppercase tracking-wider">Active POS</div>
                    </div>
                  </div>
                  <div className="space-y-2">
                    {['Dashboard', 'Orders Queue', 'Digital Menu', 'Table Layout', 'Staff Manager', 'Sales Reports', 'Settings'].map((item, idx) => (
                      <div key={idx} className={`px-3 py-2 rounded-xl text-xs font-bold flex items-center gap-2 ${idx === 0 ? 'bg-indigo-600/20 text-indigo-400 border border-indigo-500/10' : 'text-slate-500 hover:text-slate-300 hover:bg-white/5'}`}>
                        <div className="w-1.5 h-1.5 rounded-full bg-current" />{item}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Content */}
                <div className="flex-1 p-6 space-y-6 overflow-y-auto">
                  <div className="grid grid-cols-3 gap-4">
                    <div className="glass p-4 rounded-2xl border-white/5 relative overflow-hidden">
                      <div className="text-[10px] font-black text-slate-500 uppercase tracking-wider">Net Sales Today</div>
                      <div className="text-2xl font-black text-white mt-2">$4,850.50</div>
                      <span className="text-[9px] text-emerald-400 font-bold bg-emerald-950/40 border border-emerald-500/20 px-2 py-0.5 rounded-full absolute top-4 right-4">+12.4%</span>
                    </div>
                    <div className="glass p-4 rounded-2xl border-white/5 relative overflow-hidden">
                      <div className="text-[10px] font-black text-slate-500 uppercase tracking-wider">Active Tables</div>
                      <div className="text-2xl font-black text-white mt-2">14 / 20</div>
                      <div className="text-[9px] text-cyan-400 font-bold bg-cyan-950/40 border border-cyan-500/20 px-2 py-0.5 rounded-full absolute top-4 right-4">70% Full</div>
                    </div>
                    <div className="glass p-4 rounded-2xl border-white/5 relative overflow-hidden">
                      <div className="text-[10px] font-black text-slate-500 uppercase tracking-wider">Orders Processing</div>
                      <div className="text-2xl font-black text-white mt-2">8 Orders</div>
                      <span className="w-2.5 h-2.5 rounded-full bg-amber-500 animate-ping absolute top-5 right-5" />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                    <div className="lg:col-span-8 glass p-5 rounded-3xl border-white/5 space-y-4">
                      <div className="flex justify-between items-center">
                        <div className="text-xs font-black text-white uppercase tracking-wider">Hourly Revenue Forecast</div>
                        <div className="text-[10px] text-slate-500 font-bold">12:00 PM – 10:00 PM</div>
                      </div>
                      <div className="h-44 w-full relative">
                        <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
                          <defs>
                            <linearGradient id="chartGradR" x1="0" y1="0" x2="0" y2="1">
                              <stop offset="0%" stopColor="#6366F1" stopOpacity="0.4"/>
                              <stop offset="100%" stopColor="#6366F1" stopOpacity="0"/>
                            </linearGradient>
                          </defs>
                          <path d="M0,90 Q15,40 30,65 T60,25 T90,10 T100,20 L100,100 L0,100 Z" fill="url(#chartGradR)" />
                          <path d="M0,90 Q15,40 30,65 T60,25 T90,10 T100,20" fill="none" stroke="#6366F1" strokeWidth="2" strokeLinecap="round" />
                        </svg>
                        <div className="absolute bottom-0 left-0 right-0 flex justify-between text-[9px] text-slate-600 font-bold px-1">
                          <span>12 PM</span><span>2 PM</span><span>4 PM</span><span>6 PM</span><span>8 PM</span><span>10 PM</span>
                        </div>
                      </div>
                    </div>

                    <div className="lg:col-span-4 glass p-5 rounded-3xl border-white/5 space-y-4">
                      <div className="text-xs font-black text-white uppercase tracking-wider">Pending Orders</div>
                      <div className="space-y-3">
                        {[
                          { table: 'Table 4', dish: 'Grilled Salmon x2', status: 'Cooking', badge: 'bg-amber-500/20 text-amber-400 border-amber-500/20' },
                          { table: 'Takeaway #104', dish: 'BBQ Ribs, Caesar Salad', status: 'Ready', badge: 'bg-emerald-500/20 text-emerald-400 border-emerald-500/20' },
                          { table: 'Table 12', dish: 'Ribeye Steak, Fries', status: 'New', badge: 'bg-indigo-500/20 text-indigo-400 border-indigo-500/20' },
                        ].map((ord, idx) => (
                          <div key={idx} className="flex justify-between items-center text-xs border-b border-white/5 pb-2">
                            <div>
                              <div className="font-bold text-white">{ord.table}</div>
                              <div className="text-[10px] text-slate-500 mt-0.5">{ord.dish}</div>
                            </div>
                            <span className={`text-[9px] font-bold px-2 py-0.5 border rounded-full uppercase tracking-wider ${ord.badge}`}>{ord.status}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Floating badges */}
          <motion.div animate={{ y: [0,-10,0] }} transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }} className="absolute -left-12 top-1/4 hidden xl:block">
            <div className="glass-card !p-4 rounded-2xl border-indigo-500/30 glow-purple flex items-center gap-3 bg-slate-950/80">
              <div className="w-10 h-10 rounded-xl bg-indigo-600/20 flex items-center justify-center text-indigo-400"><CheckCircle2 size={20} /></div>
              <div>
                <div className="text-[9px] font-black text-slate-500 uppercase tracking-widest">Order Done</div>
                <div className="text-white text-xs font-bold">Table 7 paid invoice</div>
              </div>
            </div>
          </motion.div>
          <motion.div animate={{ y: [0,10,0] }} transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }} className="absolute -right-16 top-1/2 hidden xl:block">
            <div className="glass-card !p-4 rounded-2xl border-cyan-500/30 glow-blue flex items-center gap-3 bg-slate-950/80">
              <div className="w-10 h-10 rounded-xl bg-cyan-600/20 flex items-center justify-center text-cyan-400"><Activity size={20} /></div>
              <div>
                <div className="text-[9px] font-black text-slate-500 uppercase tracking-widest">Reports</div>
                <div className="text-white text-xs font-bold">Weekly reports generated</div>
              </div>
            </div>
          </motion.div>
        </motion.div>

        {/* Counters */}
        <div className="mt-10 md:mt-16 pt-8 border-t border-white/5 grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
          <Counter value="1,200+" label="Active Restaurants" />
          <Counter value="500k+" label="Orders Completed" />
          <Counter value="99.9%" label="System POS Uptime" />
          <Counter value="2x" label="Faster Billing Speeds" />
        </div>
      </div>
    </section>
  );
};

export default Hero;
