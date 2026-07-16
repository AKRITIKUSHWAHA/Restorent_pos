import React from 'react';
import { motion } from 'framer-motion';
import { BarChart2, ClipboardList, Users, ShoppingBag } from 'lucide-react';

const StatCard = ({ title, value }) => (
  <div className="flex flex-col bg-white/5 backdrop-blur-sm rounded-xl p-4 shadow-sm border border-white/10">
    <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">{title}</span>
    <span className="text-2xl font-black text-white mt-1.5">{value}</span>
  </div>
);

const Badge = ({ status, children }) => {
  const colors = {
    Completed: "bg-green-500/10 text-green-400 border-green-500/20",
    Preparing: "bg-yellow-500/10 text-yellow-400 border-yellow-500/20",
    Pending: "bg-red-500/10 text-red-400 border-red-500/20",
  };
  return (
    <span className={`px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider border rounded-full ${colors[status]}`}>{children}</span>
  );
};

export const DashboardPreview = () => (
  <motion.div
    initial={{ opacity: 0, scale: 0.95, y: 30 }}
    animate={{ opacity: 1, scale: 1, y: 0 }}
    transition={{ duration: 0.8 }}
    className="mt-12 max-w-6xl mx-auto bg-slate-900/90 backdrop-blur-xl rounded-[24px] shadow-2xl border border-white/10 overflow-hidden"
  >
    {/* Top statistics row */}
    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 p-6 bg-slate-950/30 border-b border-white/5">
      <StatCard title="Today's Revenue" value="₹45,280" />
      <StatCard title="Active Orders" value="124" />
      <StatCard title="Tables Occupied" value="18/25" />
      <StatCard title="Inventory Alerts" value="7" />
    </div>

    {/* Main content area */}
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 p-6">
      {/* Analytics chart */}
      <div className="bg-white/5 backdrop-blur-sm rounded-xl p-5 border border-white/10 shadow-sm flex flex-col justify-between">
        <div>
          <div className="flex items-center mb-2">
            <BarChart2 className="text-indigo-400 mr-2" size={18} />
            <h3 className="text-white font-bold text-sm uppercase tracking-wider">Weekly Revenue Chart</h3>
          </div>
        </div>
        {/* SVG Area Chart */}
        <div className="h-44 w-full relative mt-4">
          <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
            <defs>
              <linearGradient id="chartGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#6366F1" stopOpacity="0.4"/>
                <stop offset="100%" stopColor="#6366F1" stopOpacity="0"/>
              </linearGradient>
            </defs>
            <path d="M0,90 Q15,45 30,70 T60,30 T90,15 T100,25 L100,100 L0,100 Z" fill="url(#chartGrad)" />
            <path d="M0,90 Q15,45 30,70 T60,30 T90,15 T100,25" fill="none" stroke="#6366F1" strokeWidth="2.5" strokeLinecap="round" />
          </svg>
          <div className="absolute bottom-0 left-0 right-0 flex justify-between text-[9px] text-slate-500 font-bold px-1 mt-2">
            <span>Mon</span><span>Tue</span><span>Wed</span><span>Thu</span><span>Fri</span><span>Sat</span><span>Sun</span>
          </div>
        </div>
      </div>

      {/* Recent orders */}
      <div className="bg-white/5 backdrop-blur-sm rounded-xl p-5 border border-white/10 shadow-sm">
        <h3 className="text-white font-bold text-sm uppercase tracking-wider mb-4 flex items-center">
          <ClipboardList className="mr-2 text-indigo-400" size={18} />Recent Orders
        </h3>
        <ul className="space-y-3.5 text-xs text-gray-300 font-medium">
          <li className="flex justify-between items-center border-b border-white/5 pb-2">
            <span>Burger Combo #1024</span>
            <Badge status="Completed">Completed</Badge>
          </li>
          <li className="flex justify-between items-center border-b border-white/5 pb-2">
            <span>Pizza Family Pack #1025</span>
            <Badge status="Preparing">Preparing</Badge>
          </li>
          <li className="flex justify-between items-center pb-1">
            <span>Coffee Order #1026</span>
            <Badge status="Pending">Pending</Badge>
          </li>
        </ul>
      </div>
    </div>

    {/* Lower cards row */}
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 p-6 border-t border-white/5 bg-slate-950/20">
      {/* Inventory */}
      <div className="bg-white/5 backdrop-blur-sm rounded-xl p-5 border border-white/10 shadow-sm">
        <h3 className="text-white font-bold text-sm uppercase tracking-wider mb-3 flex items-center">
          <ShoppingBag className="mr-2 text-indigo-400" size={18} />Inventory Stock
        </h3>
        <ul className="space-y-2 text-xs text-gray-300 font-medium">
          <li>Vegetables <span className="float-right text-emerald-400">85%</span></li>
          <li>Dairy Products <span className="float-right text-yellow-400">60%</span></li>
          <li>Beverages <span className="float-right text-emerald-400">92%</span></li>
          <li>Meat Stock <span className="float-right text-red-400">45%</span></li>
        </ul>
      </div>

      {/* Staff */}
      <div className="bg-white/5 backdrop-blur-sm rounded-xl p-5 border border-white/10 shadow-sm">
        <h3 className="text-white font-bold text-sm uppercase tracking-wider mb-3 flex items-center">
          <Users className="mr-2 text-indigo-400" size={18} />Staff Attendance
        </h3>
        <div className="space-y-2 text-xs text-gray-300 font-medium">
          <div className="flex justify-between items-center">
            <span>Kitchen (Chefs)</span>
            <span className="font-bold text-white">6 / 6 Present</span>
          </div>
          <div className="flex justify-between items-center">
            <span>Floor (Waiters)</span>
            <span className="font-bold text-white">12 / 14 Present</span>
          </div>
          <div className="flex justify-between items-center">
            <span>Cashiers</span>
            <span className="font-bold text-white">2 / 2 Present</span>
          </div>
          <div className="w-full bg-white/5 h-1.5 rounded-full mt-3.5 overflow-hidden">
            <div className="bg-indigo-500 h-full rounded-full w-[90%]" />
          </div>
        </div>
      </div>

      {/* Top Selling Items */}
      <div className="bg-white/5 backdrop-blur-sm rounded-xl p-5 border border-white/10 shadow-sm">
        <h3 className="text-white font-bold text-sm uppercase tracking-wider mb-3">Top Selling Items</h3>
        <ul className="space-y-2 text-xs text-gray-300 font-medium">
          <li className="flex justify-between"><span>1. Burger Combo</span> <span className="text-slate-500">420 sold</span></li>
          <li className="flex justify-between"><span>2. Margherita Pizza</span> <span className="text-slate-500">312 sold</span></li>
          <li className="flex justify-between"><span>3. Cold Coffee</span> <span className="text-slate-500">254 sold</span></li>
          <li className="flex justify-between"><span>4. Paneer Tikka</span> <span className="text-slate-500">198 sold</span></li>
        </ul>
      </div>
    </div>
  </motion.div>
);

export default DashboardPreview;
