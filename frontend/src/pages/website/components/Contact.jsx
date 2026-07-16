import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Mail, Phone, ChevronDown, ChevronRight, MapPin, Clock, MessageCircle } from 'lucide-react';

const faqs = [
  { q: 'Do I need any technical knowledge to use the software?', a: 'No. The software is designed for restaurant owners and staff. Everything is simple, visual, and easy to use from day one.' },
  { q: 'Can my staff use the same account?', a: 'Yes. Premium Team and Enterprise plans allow multiple staff users under your single restaurant account, each with their own role and permissions.' },
  { q: 'Is my restaurant data private from other restaurants?', a: 'Absolutely. Every restaurant gets its own private workspace. Your orders, menu, staff, and sales data are 100% private and never visible to anyone else.' },
  { q: 'What happens after the 10-day trial?', a: 'After the trial, choose any paid plan to continue. If you do not upgrade, your account will be paused — no data is deleted for 30 days.' },
  { q: 'Can I cancel my subscription anytime?', a: 'Yes. There are no long-term contracts. You can cancel, pause, or upgrade your plan at any time from your dashboard.' },
  { q: 'Is billing and invoicing included?', a: 'Yes. All plans include billing and invoice generation. Simply select items, apply any discounts, and print or share the receipt instantly.' },
];

const FAQItem = ({ item }) => {
  const [open, setOpen] = useState(false);
  return (
    <div className={`glass-card !p-0 border border-white/5 hover:border-white/10 transition-all duration-300 overflow-hidden`}>
      <button className="w-full text-left px-7 py-6 flex justify-between items-center group" onClick={() => setOpen(!open)}>
        <span className={`text-sm font-bold transition-colors duration-300 ${open ? 'text-white' : 'text-slate-300 group-hover:text-white'}`}>{item.q}</span>
        <div className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 ml-4 transition-all duration-300 ${open ? 'bg-indigo-500/20 rotate-180' : 'bg-white/5'}`}>
          <ChevronDown size={16} className={`transition-colors ${open ? 'text-indigo-400' : 'text-slate-500'}`} />
        </div>
      </button>
      <AnimatePresence>
        {open && (
          <motion.div initial={{ height: 0 }} animate={{ height: 'auto' }} exit={{ height: 0 }} className="overflow-hidden">
            <p className="px-7 pb-6 text-sm text-slate-500 leading-relaxed">{item.a}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const Contact = ({ onBookDemoClick }) => (
  <section id="contact" className="py-20 md:py-28 relative overflow-hidden bg-slate-950/30">
    {/* CTA Banner */}
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <motion.div initial={{ opacity: 0, scale: 0.97 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true }} className="relative rounded-[2rem] sm:rounded-[2.5rem] overflow-hidden mb-12 md:mb-20">
        <div className="absolute inset-0 bg-gradient-to-br from-indigo-950 via-slate-900 to-purple-950" />
        <div className="absolute inset-0 opacity-20" style={{ backgroundImage: 'radial-gradient(circle at 20% 50%, #6366F1 0%, transparent 50%), radial-gradient(circle at 80% 20%, #8B5CF6 0%, transparent 50%), radial-gradient(circle at 60% 80%, #06B6D4 0%, transparent 40%)' }} />
        <div className="relative z-10 py-12 md:py-20 px-6 md:px-16 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-[10px] font-black uppercase tracking-[0.2em] mb-8">
            Ready to Get Started?
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-black text-white mb-6 leading-tight tracking-tight">
            Ready to Digitize <br />Your Restaurant?
          </h2>
          <p className="text-xl text-slate-400 mb-12 max-w-2xl mx-auto leading-relaxed">
            Start your free trial today and manage your entire restaurant from one powerful platform. No credit card required.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-6">
            <Link to="/signup" className="btn-primary !bg-gradient-to-r !from-indigo-600 !via-indigo-500 !to-purple-600 !px-10 !py-5 !text-sm group">
              Start Free Trial <ChevronRight size={18} className="group-hover:translate-x-1 transition-transform" />
            </Link>
            <button
              onClick={onBookDemoClick}
              className="btn-secondary !px-10 !py-5 !text-sm flex items-center gap-3 justify-center cursor-pointer"
            >
              <MessageCircle size={18} /> Schedule Demo
            </button>
          </div>
        </div>
      </motion.div>

      {/* FAQ */}
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-indigo-950/50 border border-indigo-500/20 text-indigo-400 text-[10px] font-black uppercase tracking-[0.2em] mb-6">
              Common Questions
            </div>
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-black text-white mb-4 leading-tight">
              Frequently Asked <span className="text-gradient">Questions</span>
            </h2>
          </motion.div>
        </div>
        <div className="space-y-4">
          {faqs.map((item, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 15 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.07 }} viewport={{ once: true }}>
              <FAQItem item={item} />
            </motion.div>
          ))}
        </div>
        <div className="mt-16 text-center">
          <p className="text-slate-500 text-sm mb-4">Still have questions? Reach out to our team.</p>
          <div className="flex justify-center gap-8 flex-wrap">
            <a href="mailto:info@kiaantech.com" className="flex items-center gap-2 text-indigo-400 hover:text-white transition-colors text-sm font-bold">
              <Mail size={16} /> info@kiaantech.com
            </a>
            <a href="tel:+919000000000" className="flex items-center gap-2 text-indigo-400 hover:text-white transition-colors text-sm font-bold">
              <Phone size={16} /> +91 90000 00000
            </a>
            <span className="flex items-center gap-2 text-slate-500 text-sm font-bold">
              <Clock size={16} /> Mon – Sat, 9 AM – 6 PM IST
            </span>
          </div>
        </div>
      </div>
    </div>
  </section>
);

export default Contact;
