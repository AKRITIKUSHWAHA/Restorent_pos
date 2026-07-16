import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Check, Sparkles, Zap } from 'lucide-react';
import CreateAccountModal from '../../../components/common/CreateAccountModal';

const plans = [
  {
    id: 'starter', title: 'Starter', badge: '10-Day Trial', price: 'FREE', period: '',
    description: 'Try every feature risk-free. No credit card required.',
    features: ['Full Dashboard Access', 'Order Management', 'Menu & Table Setup', 'Basic Sales Reports', 'Email Support'],
    buttonText: 'Start Free Trial', buttonLink: '/signup', highlight: false, popular: false,
  },
  {
    id: 'premium', title: 'Premium', badge: null, price: '$9', period: '/month',
    description: 'Everything a single-location restaurant needs to run smoothly.',
    features: ['All Starter Features', 'Unlimited Orders', 'Billing & Invoicing', 'Inventory Tracking', 'Priority Support'],
    buttonText: 'Get Started', buttonLink: '/signup', highlight: false, popular: false,
  },
  {
    id: 'premium-team', title: 'Premium Team', badge: 'Most Popular', price: '$19', period: '/month',
    description: 'Built for growing teams. Up to 12 staff users included.',
    features: ['All Premium Features', 'Up to 12 Users', 'Staff Management', 'Advanced Analytics', 'Customer Management', 'Priority 24/7 Support'],
    buttonText: 'Get Started', buttonLink: '/signup', highlight: true, popular: true,
  },
  {
    id: 'enterprise', title: 'Enterprise', badge: null, price: '$29', period: '/month',
    description: 'Full power for large restaurants. Up to 25 users.',
    features: ['All Team Features', 'Up to 25 Users', 'Multi-Outlet Ready', 'Custom Reports', 'Dedicated Manager', 'SLA Guarantee'],
    buttonText: 'Contact Sales', buttonLink: '/signup', highlight: false, popular: false,
  },
];

const Pricing = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState(null);

  return (
  <section id="pricing" className="py-20 md:py-28 relative overflow-hidden bg-slate-900/20">
    <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[60%] h-[50%] bg-indigo-600/5 blur-[160px] rounded-full -z-10" />
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center mb-16">
        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-indigo-950/50 border border-indigo-500/20 text-indigo-400 text-[10px] font-black uppercase tracking-[0.2em] mb-6">
            <Zap size={11} /> Simple Pricing
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl lg:text-7xl font-black text-white mb-6 leading-tight tracking-tight">
            Plans for Every <span className="text-gradient">Restaurant</span>
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto text-lg leading-relaxed">
            Start free and scale as your restaurant grows. No hidden fees. Cancel anytime.
          </p>
        </motion.div>
      </div>

      {isModalOpen && selectedPlan && (
        <CreateAccountModal 
          isOpen={isModalOpen} 
          onClose={() => setIsModalOpen(false)} 
          selectedPlan={selectedPlan} 
        />
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 items-start">
        {plans.map((plan, index) => (
          <motion.div
            key={plan.id}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            viewport={{ once: true }}
            className={`glass-card !p-6 sm:!p-8 flex flex-col relative group transition-all duration-500 ${plan.highlight ? 'border-indigo-500/50 shadow-[0_0_50px_rgba(99,102,241,0.18)] scale-[1.04] z-10' : 'border-white/5 hover:border-white/15'}`}
          >
            {plan.popular && (
              <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-gradient-to-r from-indigo-600 to-purple-600 text-[10px] font-black text-white px-4 py-1.5 rounded-full uppercase tracking-widest flex items-center gap-1.5 shadow-lg shadow-indigo-500/30 whitespace-nowrap">
                <Sparkles size={11} /> Most Popular
              </div>
            )}
            {plan.badge && !plan.popular && (
              <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 bg-gradient-to-r from-emerald-600 to-teal-600 text-[10px] font-black text-white px-4 py-1.5 rounded-full uppercase tracking-widest shadow-lg whitespace-nowrap">
                {plan.badge}
              </div>
            )}
            <div className="mb-8">
              <h3 className="text-[11px] font-black text-slate-500 uppercase tracking-[0.25em] mb-5">{plan.title}</h3>
              <div className="flex items-baseline gap-1 mb-4">
                <span className="text-5xl font-black text-white">{plan.price}</span>
                {plan.period && <span className="text-slate-500 font-bold text-sm">{plan.period}</span>}
              </div>
              <p className="text-slate-500 text-xs leading-relaxed font-medium group-hover:text-slate-300 transition-colors min-h-[40px]">{plan.description}</p>
            </div>
            <div className="space-y-3.5 mb-10 flex-grow">
              {plan.features.map((feat) => (
                <div key={feat} className="flex items-start gap-3 text-xs font-bold text-slate-400">
                  <div className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 mt-0.5 ${plan.highlight ? 'bg-indigo-600/20 text-indigo-400' : 'bg-white/5 text-slate-500'}`}>
                    <Check size={11} strokeWidth={4} />
                  </div>
                  {feat}
                </div>
              ))}
            </div>
            <button
              onClick={() => {
                setSelectedPlan(plan);
                setIsModalOpen(true);
              }}
              className={`w-full py-4 rounded-2xl font-black uppercase tracking-widest text-[11px] transition-all duration-500 active:scale-95 text-center block ${plan.highlight ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-xl shadow-indigo-600/30 hover:opacity-90' : plan.id === 'starter' ? 'bg-gradient-to-r from-emerald-600 to-teal-600 text-white hover:opacity-90' : 'bg-white/5 hover:bg-white/10 text-white border border-white/10'}`}
            >
              {plan.buttonText}
            </button>
            <div className={`absolute inset-0 bg-gradient-to-br transition-opacity duration-500 opacity-0 group-hover:opacity-[0.04] pointer-events-none rounded-[24px] ${plan.highlight ? 'from-indigo-500 to-purple-500' : 'from-slate-400 to-slate-600'}`} />
          </motion.div>
        ))}
      </div>
      <motion.p initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} className="text-center text-slate-600 text-xs mt-12 font-medium">
        All plans include a 10-day free trial. No credit card required. Cancel anytime.
      </motion.p>
    </div>
  </section>
  );
};

export default Pricing;
