import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Lock, CreditCard, LogOut, Sparkles, ShieldAlert,
  CheckCircle2, ArrowRight, Crown, Zap, Star, HelpCircle
} from 'lucide-react';
import HelpModal from '../../components/common/HelpModal';


const plans = [
  {
    id: 'basic',
    name: 'Starter',
    price: '₹1,499',
    period: '/month',
    color: 'from-slate-600 to-slate-800',
    badge: null,
    features: ['Up to 20 Tables', '5 Staff Accounts', 'POS & Orders', 'Basic Reports'],
    icon: Star,
  },
  {
    id: 'pro',
    name: 'Professional',
    price: '₹2,999',
    period: '/month',
    color: 'from-primary to-primary-hover',
    badge: 'Most Popular',
    features: ['Unlimited Tables', '25 Staff Accounts', 'Full POS Suite', 'Advanced Reports', 'Kitchen Display', 'Room Management'],
    icon: Zap,
  },
  {
    id: 'enterprise',
    name: 'Enterprise',
    price: '₹5,999',
    period: '/month',
    color: 'from-amber-500 to-orange-600',
    badge: 'Best Value',
    features: ['Everything in Pro', 'Multi-Location', 'Dedicated Support', 'Custom Integrations', 'SLA Guarantee', 'White Label'],
    icon: Crown,
  },
];

const SubscriptionExpired = () => {
  const navigate = useNavigate();
  const { logout } = useAuth();
  const [selectedPlan, setSelectedPlan] = useState('pro');
  const [showHelp, setShowHelp] = useState(false);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const handleUpgrade = () => {
    window.open('https://kiaantechnology.com/pricing', '_blank');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex flex-col items-center justify-start overflow-y-auto relative">
      {/* Animated background blobs */}
      <div className="fixed top-[-10%] right-[-5%] w-[40rem] h-[40rem] bg-primary/10 rounded-full blur-[120px] pointer-events-none animate-pulse" />
      <div className="fixed bottom-[-10%] left-[-5%] w-[35rem] h-[35rem] bg-amber-500/10 rounded-full blur-[120px] pointer-events-none animate-pulse" style={{ animationDelay: '1s' }} />

      {/* Top nav bar */}
      <div className="w-full sticky top-0 z-50 bg-slate-900/80 backdrop-blur-md border-b border-white/5 px-4 md:px-8 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-primary/20 rounded-xl flex items-center justify-center">
            <Lock className="w-4 h-4 text-primary" />
          </div>
          <span className="text-white font-black text-sm uppercase tracking-widest">Restaurant SaaS</span>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={() => setShowHelp(true)}
            className="flex items-center gap-2 px-4 py-2 rounded-xl bg-primary/10 hover:bg-primary/20 border border-primary/20 text-primary text-xs font-bold uppercase tracking-widest transition-all"
          >
            <HelpCircle className="w-4 h-4" />
            Help
          </button>
          <button
            onClick={handleLogout}
            className="flex items-center gap-2 px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-white/60 hover:text-white text-xs font-bold uppercase tracking-widest transition-all"
          >
            <LogOut className="w-4 h-4" />
            Logout
          </button>
        </div>
      </div>

      <div className="w-full max-w-5xl mx-auto px-4 py-12 md:py-16 space-y-12">
        {/* Hero section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center space-y-6"
        >
          {/* Lock icon */}
          <div className="relative w-28 h-28 mx-auto">
            <div className="absolute inset-0 bg-primary/20 rounded-3xl blur-xl animate-pulse" />
            <div className="relative w-28 h-28 bg-gradient-to-br from-slate-700 to-slate-800 rounded-3xl flex items-center justify-center border border-white/10 shadow-2xl">
              <ShieldAlert className="w-12 h-12 text-primary" />
            </div>
          </div>

          <div>
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-red-500/10 border border-red-500/20 text-red-400 text-[10px] font-black uppercase tracking-widest mb-4">
              <div className="w-1.5 h-1.5 bg-red-500 rounded-full animate-pulse" />
              Trial Expired
            </div>
            <h1 className="text-3xl md:text-5xl font-black text-white tracking-tight leading-tight">
              Your Free Trial Has <span className="text-primary">Ended</span>
            </h1>
            <p className="text-slate-400 text-sm md:text-base font-medium mt-4 max-w-xl mx-auto leading-relaxed">
              Your 10-day free trial is over. Choose a plan below to continue using all features without interruption.
            </p>
          </div>
        </motion.div>

        {/* Pricing plans */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6"
        >
          {plans.map((plan, index) => {
            const Icon = plan.icon;
            const isSelected = selectedPlan === plan.id;
            return (
              <motion.div
                key={plan.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 * index }}
                onClick={() => setSelectedPlan(plan.id)}
                className={`relative cursor-pointer rounded-3xl border-2 p-6 md:p-8 transition-all duration-300 ${
                  isSelected
                    ? 'border-primary bg-primary/5 shadow-2xl shadow-primary/20 scale-[1.02]'
                    : 'border-white/10 bg-white/5 hover:border-white/20 hover:bg-white/8'
                }`}
              >
                {plan.badge && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 bg-primary text-white text-[9px] font-black uppercase tracking-widest rounded-full shadow-lg shadow-primary/30">
                    {plan.badge}
                  </div>
                )}

                <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${plan.color} flex items-center justify-center shadow-xl mb-6`}>
                  <Icon className="w-6 h-6 text-white" />
                </div>

                <h3 className="text-white font-black text-lg uppercase tracking-tight">{plan.name}</h3>
                <div className="flex items-baseline gap-1 mt-2 mb-6">
                  <span className="text-white text-3xl font-black">{plan.price}</span>
                  <span className="text-slate-500 text-sm font-bold">{plan.period}</span>
                </div>

                <div className="space-y-3">
                  {plan.features.map((feature, i) => (
                    <div key={i} className="flex items-center gap-3">
                      <div className="w-5 h-5 rounded-full bg-primary/20 flex items-center justify-center shrink-0">
                        <CheckCircle2 className="w-3 h-3 text-primary" />
                      </div>
                      <span className="text-slate-300 text-xs font-bold">{feature}</span>
                    </div>
                  ))}
                </div>

                {isSelected && (
                  <div className="mt-6 w-full py-2 rounded-xl bg-primary/20 border border-primary/30 text-primary text-[10px] font-black uppercase tracking-widest text-center">
                    Selected
                  </div>
                )}
              </motion.div>
            );
          })}
        </motion.div>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="flex flex-col sm:flex-row gap-4 justify-center max-w-md mx-auto"
        >
          <button
            onClick={handleUpgrade}
            className="flex-1 py-4 px-8 bg-primary hover:bg-primary-hover text-white rounded-2xl font-black uppercase tracking-widest text-sm shadow-2xl shadow-primary/30 flex items-center justify-center gap-3 transition-all active:scale-95"
          >
            <CreditCard className="w-5 h-5" />
            Upgrade Now
            <ArrowRight className="w-4 h-4" />
          </button>
          <button
            onClick={handleLogout}
            className="flex-1 py-4 px-8 bg-white/5 hover:bg-white/10 text-white/60 hover:text-white border border-white/10 rounded-2xl font-black uppercase tracking-widest text-sm flex items-center justify-center gap-3 transition-all"
          >
            <LogOut className="w-4 h-4" />
            Logout
          </button>
        </motion.div>

        <div className="text-center">
          <p className="text-slate-600 text-xs font-bold">
            Need help? Contact us at{' '}
            <a href="mailto:info@kiaantechnology.com" className="text-primary hover:underline">
              info@kiaantechnology.com
            </a>{' '}
            or call{' '}
            <a href="tel:+919752100980" className="text-primary hover:underline">
              +91 97521 00980
            </a>
          </p>
        </div>
        {/* Help & Support Modal */}
        <AnimatePresence>
          {showHelp && <HelpModal onClose={() => setShowHelp(false)} />}
        </AnimatePresence>

      </div>
    </div>
  );
};

export default SubscriptionExpired;
