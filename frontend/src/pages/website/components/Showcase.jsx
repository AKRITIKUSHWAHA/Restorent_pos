import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { LayoutDashboard, ShoppingBag, UtensilsCrossed, Receipt, Package, Users, BarChart3, UserCircle, Bell } from 'lucide-react';

const modules = [
  { name: 'Dashboard', icon: LayoutDashboard, description: 'Live overview of sales, orders, tables, and staff activity.', gradient: 'from-indigo-600 to-indigo-400', bg: 'bg-indigo-950/30 border-indigo-500/20', hover: 'hover:border-indigo-500/60 hover:shadow-indigo-500/10' },
  { name: 'Order Management', icon: ShoppingBag, description: 'Process dine-in, takeaway, and delivery orders in real time.', gradient: 'from-purple-600 to-purple-400', bg: 'bg-purple-950/30 border-purple-500/20', hover: 'hover:border-purple-500/60 hover:shadow-purple-500/10' },
  { name: 'Menu Management', icon: UtensilsCrossed, description: 'Add, edit, and organise menu items with categories and images.', gradient: 'from-cyan-600 to-cyan-400', bg: 'bg-cyan-950/30 border-cyan-500/20', hover: 'hover:border-cyan-500/60 hover:shadow-cyan-500/10' },
  { name: 'Billing & Invoicing', icon: Receipt, description: 'Generate bills, apply taxes, split payments, and print receipts.', gradient: 'from-amber-600 to-amber-400', bg: 'bg-amber-950/30 border-amber-500/20', hover: 'hover:border-amber-500/60 hover:shadow-amber-500/10' },
  { name: 'Inventory Management', icon: Package, description: 'Track stock levels, set low-stock alerts, and manage suppliers.', gradient: 'from-emerald-600 to-emerald-400', bg: 'bg-emerald-950/30 border-emerald-500/20', hover: 'hover:border-emerald-500/60 hover:shadow-emerald-500/10' },
  { name: 'Staff Management', icon: Users, description: 'Assign roles, manage shifts, and track staff performance.', gradient: 'from-rose-600 to-rose-400', bg: 'bg-rose-950/30 border-rose-500/20', hover: 'hover:border-rose-500/60 hover:shadow-rose-500/10' },
  { name: 'Sales Reports', icon: BarChart3, description: 'Daily, weekly, and monthly reports with charts and insights.', gradient: 'from-sky-600 to-sky-400', bg: 'bg-sky-950/30 border-sky-500/20', hover: 'hover:border-sky-500/60 hover:shadow-sky-500/10' },
  { name: 'Customer Management', icon: UserCircle, description: 'Manage customer profiles, order history, and loyalty data.', gradient: 'from-violet-600 to-violet-400', bg: 'bg-violet-950/30 border-violet-500/20', hover: 'hover:border-violet-500/60 hover:shadow-violet-500/10' },
  { name: 'Notifications', icon: Bell, description: 'Real-time alerts for new orders, low stock, and staff updates.', gradient: 'from-fuchsia-600 to-fuchsia-400', bg: 'bg-fuchsia-950/30 border-fuchsia-500/20', hover: 'hover:border-fuchsia-500/60 hover:shadow-fuchsia-500/10' },
];

const Showcase = () => {
  const [active, setActive] = useState(null);
  return (
    <section id="modules" className="py-20 md:py-28 relative overflow-hidden">
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-1/3 left-1/4 w-[35%] h-[40%] bg-indigo-600/6 blur-[160px] rounded-full" />
        <div className="absolute bottom-1/4 right-1/4 w-[30%] h-[35%] bg-purple-600/6 blur-[140px] rounded-full" />
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-purple-950/50 border border-purple-500/20 text-purple-400 text-[10px] font-black uppercase tracking-[0.2em] mb-6">
              Complete Platform
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-7xl font-black text-white mb-6 leading-tight tracking-tight">
              Everything In <span className="text-gradient">One Place</span>
            </h2>
            <p className="text-slate-400 max-w-2xl mx-auto text-lg leading-relaxed">
              Nine powerful modules working together to run every aspect of your restaurant — from the kitchen to the cashier.
            </p>
          </motion.div>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {modules.map((mod, index) => (
            <motion.div
              key={mod.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.07, duration: 0.5 }}
              viewport={{ once: true }}
              onMouseEnter={() => setActive(index)}
              onMouseLeave={() => setActive(null)}
              className={`relative glass-card !p-7 border transition-all duration-500 cursor-pointer group overflow-hidden ${mod.bg} ${mod.hover} hover:shadow-2xl hover:-translate-y-2`}
            >
              <div className={`absolute inset-0 bg-gradient-to-br ${mod.gradient} opacity-0 group-hover:opacity-5 transition-opacity duration-500 rounded-[24px]`} />
              <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${mod.gradient} flex items-center justify-center mb-5 shadow-lg group-hover:scale-110 transition-transform duration-300 relative z-10`}>
                <mod.icon size={22} className="text-white" />
              </div>
              <div className="relative z-10">
                <h3 className="text-base font-bold text-white mb-2">{mod.name}</h3>
                <p className="text-slate-500 text-sm leading-relaxed group-hover:text-slate-300 transition-colors">{mod.description}</p>
              </div>
              <div className={`absolute bottom-0 left-0 h-0.5 bg-gradient-to-r ${mod.gradient} w-0 group-hover:w-full transition-all duration-500 rounded-full`} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Showcase;
