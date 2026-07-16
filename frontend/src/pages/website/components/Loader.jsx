import React from 'react';
import { motion } from 'framer-motion';

const Loader = () => {
  return (
    <div className="fixed inset-0 z-[9999] bg-slate-950 flex flex-col items-center justify-center">
      <div className="relative">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ repeat: Infinity, duration: 1.5, ease: "linear" }}
          className="w-24 h-24 border-4 border-white/5 border-t-indigo-500 rounded-full"
        />
        <motion.div
          animate={{ rotate: -360 }}
          transition={{ repeat: Infinity, duration: 2, ease: "linear" }}
          className="absolute inset-2 border-4 border-white/5 border-b-purple-500 rounded-full"
        />
        {/* Real logo in the center */}
        <div className="absolute inset-0 flex items-center justify-center">
          <img
            src="/logo.png"
            alt="Kiaan's Restaurant"
            className="w-12 h-12 object-contain drop-shadow-2xl"
          />
        </div>
      </div>
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: [0, 1, 0] }}
        transition={{ repeat: Infinity, duration: 1.5 }}
      >
        <div className="text-white font-bold tracking-widest text-sm uppercase">
        Kiaan's Restaurant
        </div>
      </motion.p>
    </div>
  );
};

export default Loader;
