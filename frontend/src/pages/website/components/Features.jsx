import React from 'react';
import { motion } from 'framer-motion';
import { ShoppingBag, UtensilsCrossed, Receipt, Users, TrendingUp, BarChart3, ChevronRight } from 'lucide-react';

const features = [
  { title: 'Order Management', description: 'Manage dine-in, takeaway, and online orders efficiently from a single live queue.', icon: ShoppingBag, gradient: 'from-indigo-600 to-indigo-400', glow: 'hover:shadow-indigo-500/20', border: 'hover:border-indigo-500/30' },
  { title: 'Menu Management', description: 'Create and update menu items with pricing, categories, and availability in real time.', icon: UtensilsCrossed, gradient: 'from-purple-600 to-purple-400', glow: 'hover:shadow-purple-500/20', border: 'hover:border-purple-500/30' },
  { title: 'Billing & Invoicing', description: 'Generate itemised bills, apply discounts, and accept multiple payment methods instantly.', icon: Receipt, gradient: 'from-cyan-600 to-cyan-400', glow: 'hover:shadow-cyan-500/20', border: 'hover:border-cyan-500/30' },
  { title: 'Staff Management', description: 'Manage employee roles, shift schedules, and daily operations across your restaurant.', icon: Users, gradient: 'from-emerald-600 to-emerald-400', glow: 'hover:shadow-emerald-500/20', border: 'hover:border-emerald-500/30' },
  { title: 'Sales Tracking', description: 'Monitor daily, weekly, and monthly sales performance with live dashboards and charts.', icon: TrendingUp, gradient: 'from-amber-600 to-amber-400', glow: 'hover:shadow-amber-500/20', border: 'hover:border-amber-500/30' },
  { title: 'Reports & Analytics', description: 'View restaurant performance through smart reports, peak-hour analysis, and insights.', icon: BarChart3, gradient: 'from-rose-600 to-rose-400', glow: 'hover:shadow-rose-500/20', border: 'hover:border-rose-500/30' },
];

const Features = () => (
  <section id="features" className="py-20 md:py-28 relative">
    <div className="absolute top-1/2 right-0 w-[40%] h-[50%] bg-indigo-600/5 blur-[140px] -translate-y-1/2 rounded-full -z-10" />
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center mb-16">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-indigo-950/50 border border-indigo-500/20 text-indigo-400 text-[10px] font-black uppercase tracking-[0.2em] mb-6">
            Everything You Need
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-7xl font-black text-white mb-6 leading-tight tracking-tight">
            Why Restaurant Owners <br /><span className="text-gradient">Choose Us</span>
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto text-lg leading-relaxed">
            Every tool a restaurant owner needs, built into one seamless platform. No technical skills required.
          </p>
        </motion.div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {features.map((feature, index) => (
          <motion.div
            key={feature.title}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1, duration: 0.6 }}
            viewport={{ once: true }}
            className={`glass-card !p-8 group hover:translate-y-[-10px] transition-all duration-500 border-white/5 ${feature.border} ${feature.glow} hover:shadow-2xl`}
          >
            <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${feature.gradient} flex items-center justify-center mb-7 shadow-xl group-hover:scale-110 transition-transform duration-500`}>
              <feature.icon size={26} className="text-white" />
            </div>
            <h3 className="text-xl font-bold text-white mb-3">{feature.title}</h3>
            <p className="text-slate-500 text-sm leading-relaxed font-medium group-hover:text-slate-300 transition-colors">{feature.description}</p>
            <div className="mt-7 pt-5 border-t border-white/5 flex items-center gap-2 text-xs font-bold text-slate-600 group-hover:text-indigo-400 transition-colors uppercase tracking-widest cursor-pointer">
              Learn More <ChevronRight size={14} strokeWidth={3} />
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default Features;
