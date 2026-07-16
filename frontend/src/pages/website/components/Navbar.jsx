import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X, ChevronRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Features', href: '#features' },
    { name: 'How It Works', href: '#workflow' },
    { name: 'Modules', href: '#modules' },
    { name: 'Pricing', href: '#pricing' },
    { name: 'Testimonials', href: '#testimonials' },
  ];

  return (
    <nav className={`fixed w-full z-[100] transition-all duration-500 ${scrolled ? 'bg-slate-950/80 backdrop-blur-2xl py-2 md:py-3 border-b border-white/5 shadow-[0_0_30px_rgba(0,0,0,0.5)]' : 'bg-transparent py-4 md:py-6'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          <Link to="/" className="flex items-center gap-3 group relative">
            <div className="relative w-12 h-12 flex items-center justify-center">
              <div className="absolute inset-0 bg-gradient-to-tr from-indigo-600 via-indigo-500 to-purple-500 rounded-xl blur-lg opacity-30 group-hover:opacity-60 transition-opacity"></div>
              <img
                src="/logo.png"
                alt="KIAAN'S RESTAURANT"
                className="w-11 h-11 object-contain relative z-10 drop-shadow-lg group-hover:scale-110 transition-transform duration-300"
              />
            </div>
            <div className="flex flex-col">
              <span className="text-sm sm:text-xl font-black tracking-tight text-white leading-none">
                KIAAN'S RESTAURANT
              </span>
              <span className="hidden sm:block text-[10px] font-bold text-slate-500 uppercase tracking-[0.3em] mt-1">Restaurant POS</span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center space-x-12">
            <div className="flex items-center space-x-8">
              {navLinks.map((link) => (
                <a key={link.name} href={link.href} className="text-xs font-bold text-slate-400 hover:text-white transition-all uppercase tracking-widest hover:scale-105 active:scale-95">
                  {link.name}
                </a>
              ))}
            </div>
            <div className="flex items-center space-x-6 pl-8 border-l border-white/10">

              <Link to="/login" className="text-xs font-bold text-slate-400 hover:text-white uppercase tracking-widest">Log in</Link>
              <Link to="/signup" className="btn-primary !bg-gradient-to-r !from-indigo-600 !via-indigo-500 !to-purple-600 !px-6 !py-2.5 !text-[11px] uppercase tracking-widest shadow-indigo-500/20">
                Free Trial <ChevronRight size={14} strokeWidth={3} />
              </Link>
            </div>
          </div>

          {/* Mobile Button */}
          <div className="lg:hidden flex items-center">
            <button onClick={() => setIsOpen(!isOpen)} className="text-white p-2 glass rounded-xl">
              {isOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-slate-950/95 backdrop-blur-3xl border-b border-white/10 overflow-hidden"
          >
            <div className="px-6 py-12 space-y-8">
              {navLinks.map((link) => (
                <a key={link.name} href={link.href} onClick={() => setIsOpen(false)} className="block text-2xl font-bold text-white hover:text-indigo-400 transition-colors">
                  {link.name}
                </a>
              ))}
              <div className="pt-8 border-t border-white/10 flex flex-col gap-4">

                <Link to="/login" className="w-full text-center py-4 text-slate-400 font-bold uppercase tracking-widest text-xs">Log in</Link>
                <Link to="/signup" className="w-full btn-primary !bg-gradient-to-r !from-indigo-600 !via-indigo-500 !to-purple-600 !py-6">Start Free Trial</Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
