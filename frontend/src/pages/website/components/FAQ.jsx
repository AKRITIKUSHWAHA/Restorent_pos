import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Minus } from 'lucide-react';

const faqs = [
  {
    question: 'How does the 10-day trial work?',
    answer: 'You get full access to all features for 10 days. No credit card required. At the end of the trial, you can choose a plan to keep using the platform.',
  },
  {
    question: 'Can I upgrade or downgrade my plan later?',
    answer: 'Yes, you can change your plan at any time. If you upgrade, the new features will be available immediately.',
  },
  {
    question: 'Is my company data secure?',
    answer: 'Absolutely. We use industry-standard encryption and follow strict security protocols to ensure your data stays private and safe.',
  },
  {
    question: 'Do you provide customer support?',
    answer: 'Yes, all plans include email support. Premium plans include priority support and a dedicated account manager.',
  },
];

const FAQ = () => {
  const [activeIndex, setActiveIndex] = useState(null);

  return (
    <section id="faq" className="py-24 bg-slate-900/30">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-white mb-6">Frequently Asked <span className="text-gradient">Questions</span></h2>
          <p className="text-slate-400">Everything you need to know about the platform and billing.</p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div key={index} className="glass-card !p-0 overflow-hidden border-white/5">
              <button
                onClick={() => setActiveIndex(activeIndex === index ? null : index)}
                className="w-full flex items-center justify-between p-6 text-left hover:bg-white/5 transition-colors"
                aria-expanded={activeIndex === index}
              >
                <span className="text-lg font-semibold text-white">{faq.question}</span>
                <span className="text-purple-400">
                  {activeIndex === index ? <Minus size={20} /> : <Plus size={20} />}
                </span>
              </button>
              <AnimatePresence>
                {activeIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="px-6 pb-6 text-slate-400 leading-relaxed">
                      {faq.answer}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQ;
