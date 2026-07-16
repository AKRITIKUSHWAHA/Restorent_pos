import React from 'react';
import { motion } from 'framer-motion';
import { Target, Zap, Shield } from 'lucide-react';

const About = () => {
  return (
    <section id="about" className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-10 md:gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white leading-tight">
              Our Mission: <span className="text-gradient">Simplify Human Resources</span>
            </h2>
            <p className="text-slate-400 text-lg leading-relaxed">
              Kiaan Technology provides innovative HRMS solutions designed to simplify workforce management, automate HR processes, and improve employee productivity.
            </p>
            
            <div className="space-y-6">
              {[
                { icon: Target, title: 'Precision Management', desc: 'Accurate tracking for every employee detail.' },
                { icon: Zap, title: 'Automation First', desc: 'Reduce manual work by up to 80% with our workflows.' },
                { icon: Shield, title: 'Enterprise Security', desc: 'Bank-grade security for your sensitive data.' }
              ].map((item, i) => (
                <div key={i} className="flex gap-4">
                  <div className="w-12 h-12 glass rounded-xl flex items-center justify-center text-purple-400 shrink-0">
                    <item.icon size={20} />
                  </div>
                  <div>
                    <h4 className="text-white font-bold">{item.title}</h4>
                    <p className="text-slate-400 text-sm">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="glass-card p-6 rounded-[2rem] border-white/5 relative z-10">
              <div className="aspect-square bg-gradient-to-br from-slate-800 to-slate-900 rounded-2xl flex items-center justify-center p-8">
                <div className="text-center">
                  <div className="text-6xl font-bold text-white mb-2">99%</div>
                  <div className="text-slate-400 uppercase tracking-widest text-xs font-bold">Client Satisfaction</div>
                  <div className="mt-8 flex justify-center -space-x-3">
                    {[1, 2, 3, 4, 5].map(i => (
                      <div key={i} className="w-10 h-10 rounded-full border-2 border-slate-900 bg-slate-800 flex items-center justify-center text-[10px] text-white">U{i}</div>
                    ))}
                    <div className="w-10 h-10 rounded-full border-2 border-slate-900 bg-purple-600 flex items-center justify-center text-[10px] text-white font-bold">+500</div>
                  </div>
                </div>
              </div>
            </div>
            {/* Background decorative elements */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-purple-600/30 blur-[100px] rounded-full -z-10" />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
