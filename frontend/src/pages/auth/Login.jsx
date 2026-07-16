import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth, roles } from '../../context/AuthContext';
import { useSettings } from '../../context/SettingsContext';
import {
  LogIn, Mail, Lock, AlertCircle, CheckCircle2,
  HelpCircle, X, Phone, MessageSquare, Send, ChevronRight, UserPlus
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import foodHero from '../../assets/food-hero.png';
import api from '../../services/api';

import HelpModal from '../../components/common/HelpModal';


/* ─────────────────────────────── Login Page ────────────────────────────────── */
const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [isRegister, setIsRegister] = useState(false);
  const [inlineError, setInlineError] = useState(null);
  const [inlineSuccess, setInlineSuccess] = useState(null);
  const [loading, setLoading] = useState(false);
  const [showHelp, setShowHelp] = useState(false);
  const { login, signup, googleLogin, appleLogin, getDashboardPath } = useAuth();
  const { settings } = useSettings();
  const navigate = useNavigate();
  const [toast, setToast] = useState(null);

  const showToastMessage = (message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 4000);
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    setInlineError(null);
    setInlineSuccess(null);
    setLoading(true);
    const result = await login(email, password);
    setLoading(false);
    if (result.success) {
      const path = getDashboardPath(result.user.role_name);
      navigate(path);
    } else {
      if (result.message.includes('No account found with this email') || result.message.toLowerCase().includes('not found')) {
        setInlineError('No account found with this email. Please create a new account.');
      } else {
        showToastMessage(result.message, 'error');
      }
    }
  };

  const handleSignup = async (e) => {
    e.preventDefault();
    setInlineError(null);
    setInlineSuccess(null);

    if (!fullName || !email || !password || !confirmPassword) {
      setInlineError('All fields are required.');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setInlineError('Please enter a valid email address.');
      return;
    }

    if (password.length < 8) {
      setInlineError('Password must be at least 8 characters long.');
      return;
    }

    if (password !== confirmPassword) {
      setInlineError('Password and Confirm Password do not match.');
      return;
    }

    setLoading(true);
    const result = await signup(fullName, email, password);
    setLoading(false);

    if (result.success) {
      setInlineSuccess('Account created successfully. Please login.');
      showToastMessage('Account created successfully. Please login.', 'success');
      setFullName('');
      setConfirmPassword('');
      setTimeout(() => {
        setIsRegister(false);
        setInlineSuccess(null);
      }, 2000);
    } else {
      setInlineError(result.message);
    }
  };

  const handleGoogleCredentialResponse = async (response) => {
    setLoading(true);
    try {
      const result = await googleLogin(response.credential);
      if (result.success) {
        const path = getDashboardPath(result.user.role_name);
        navigate(path);
      } else {
        showToastMessage(result.message, 'error');
      }
    } catch (err) {
      showToastMessage(err.message || 'Google Sign-In failed', 'error');
    } finally {
      setLoading(false);
    }
  };

  const handleAppleLogin = async () => {
    if (!window.AppleID) {
      showToastMessage('Apple Sign-In is not loaded yet', 'error');
      return;
    }
    setLoading(true);
    try {
      const response = await window.AppleID.auth.signIn();
      const result = await appleLogin(response.authorization.id_token, response.user);
      if (result.success) {
        const path = getDashboardPath(result.user.role_name);
        navigate(path);
      } else {
        showToastMessage(result.message, 'error');
      }
    } catch (err) {
      console.error(err);
      if (err.error !== 'popup_closed_by_user') {
        showToastMessage(err.message || 'Apple Sign-In failed', 'error');
      }
    } finally {
      setLoading(false);
    }
  };

  React.useEffect(() => {
    let googleSignInRendered = false;

    const renderGoogleButton = () => {
      if (window.google?.accounts?.id) {
        const container = document.getElementById('googleSignInDiv');
        if (container) {
          const containerWidth = container.clientWidth || (window.innerWidth < 460 ? window.innerWidth - 96 : 364);
          const buttonWidth = Math.min(Math.max(containerWidth, 200), 400);
          container.innerHTML = '';
          window.google.accounts.id.renderButton(container, {
            theme: 'outline',
            size: 'large',
            width: buttonWidth,
            text: 'continue_with',
            shape: 'pill',
            logo_alignment: 'center'
          });
          googleSignInRendered = true;
        }
      }
    };

    const initializeGoogleSignIn = () => {
      if (window.google?.accounts?.id) {
        window.google.accounts.id.initialize({
          client_id: import.meta.env.VITE_GOOGLE_CLIENT_ID,
          callback: handleGoogleCredentialResponse,
        });
        renderGoogleButton();
      }
    };

    const interval = setInterval(() => {
      if (window.google?.accounts?.id) {
        initializeGoogleSignIn();
        clearInterval(interval);
      }
    }, 100);

    const handleResize = () => { if (googleSignInRendered) renderGoogleButton(); };
    window.addEventListener('resize', handleResize);
    return () => { clearInterval(interval); window.removeEventListener('resize', handleResize); };
  }, []);

  React.useEffect(() => {
    const initializeAppleSignIn = () => {
      if (window.AppleID) {
        window.AppleID.auth.init({
          clientId: import.meta.env.VITE_APPLE_CLIENT_ID,
          scope: 'name email',
          redirectURI: import.meta.env.VITE_APPLE_REDIRECT_URI || window.location.origin,
          state: 'apple-auth-state',
          usePopup: true,
        });
      }
    };
    const interval = setInterval(() => {
      if (window.AppleID) { initializeAppleSignIn(); clearInterval(interval); }
    }, 100);
    return () => clearInterval(interval);
  }, []);

  const handleDemoLogin = (role) => {
    const roleEmails = {
      ADMIN: 'admin@gilahouse.com',
      MANAGER: 'manager@gilahouse.com',
      WAITER: 'waiter@gilahouse.com',
      CHEF: 'chef@gilahouse.com',
      CASHIER: 'cashier@gilahouse.com',
      CUSTOMER: 'customer@gilahouse.com'
    };
    setEmail(roleEmails[role] || `${role.toLowerCase()}@gilahouse.com`);
    setPassword(`${role.toLowerCase()}123`);
  };

  return (
    <div className="h-screen w-full bg-background flex items-start md:items-center justify-center p-4 py-8 md:py-12 relative overflow-y-auto overflow-x-hidden scrollbar-hide">

      {/* Help & Support Modal */}
      <AnimatePresence>
        {showHelp && <HelpModal onClose={() => setShowHelp(false)} />}
      </AnimatePresence>

      {/* Toast Feedback */}
      {toast && (
        <div className="fixed top-6 left-1/2 -translate-x-1/2 z-[9999] px-6 py-3 bg-primary text-white rounded-2xl shadow-2xl flex items-center gap-3 font-black text-[10px] uppercase tracking-widest border border-primary/20 animate-in fade-in slide-in-from-top-4 duration-300">
          {toast.type === 'success' ? <CheckCircle2 className="w-4 h-4" /> : <AlertCircle className="w-4 h-4" />}
          {toast.message}
        </div>
      )}

      {/* Background Tropical Blobs */}
      <div className="absolute top-[-10%] right-[-10%] w-[40rem] h-[40rem] bg-primary/[0.05] rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-[-10%] left-[-10%] w-[35rem] h-[35rem] bg-surface rounded-full blur-[100px] pointer-events-none" />

      {/* Main Glass Card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative z-10 w-full max-w-6xl bg-slate-900/70 border border-white/10 rounded-[40px] flex flex-col md:flex-row overflow-hidden shadow-2xl backdrop-blur-xl"
      >
        {/* Left Side: Branding & Full-Section Hero Image */}
        <div className="flex-1 relative overflow-hidden group min-h-[200px] md:min-h-full">
          <motion.img
            initial={{ scale: 1.1, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 1.2 }}
            src={foodHero}
            alt="Restaurant Hero"
            className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 opacity-40"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-purple-600/20 to-blue-600/20" />
          <div className="relative z-20 h-full flex flex-col justify-between p-6 md:p-12">
            <div>
              <div className="flex items-center gap-3">
                 <img src="/logo.png" alt="Logo" className="w-12 h-12 object-contain" />
                <span className="text-2xl md:text-3xl font-black tracking-tight text-white drop-shadow-2xl">
                  Kiaan's <span className="font-light text-slate-400">Restaurant</span>
                </span>
              </div>
            </div>
            <div className="bg-white/5 backdrop-blur-md p-4 md:p-6 rounded-3xl border border-white/10 w-fit hidden sm:block">
              <p className="text-white text-sm font-bold tracking-widest uppercase italic">Modern Restaurant Management</p>
              <div className="w-12 h-1 bg-purple-600 mt-3 rounded-full shadow-lg shadow-purple-600/50"></div>
            </div>
          </div>
        </div>

        {/* Right Side: Form (Login or Signup) */}
        <div className="w-full md:w-[460px] p-6 md:p-12 flex flex-col justify-center bg-slate-900/50 relative border-l border-white/10">

          {isRegister ? (
            /* ──────────────────────── Registration Form ──────────────────────── */
            <>
              <div className="flex flex-col mb-8 md:mb-10">
                <h2 className="text-2xl md:text-3xl font-bold text-white tracking-tight leading-none">
                  Create <span className="text-purple-400">Account</span>
                </h2>
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-2">
                  Join our restaurant management hub
                </p>
              </div>

              {inlineError && (
                <div className="mb-6 px-4 py-3 bg-red-500/10 border border-red-500/20 rounded-xl flex items-center gap-3 text-red-400 text-xs font-semibold">
                  <AlertCircle size={18} className="shrink-0" />
                  <span>{inlineError}</span>
                </div>
              )}

              {inlineSuccess && (
                <div className="mb-6 px-4 py-3 bg-emerald-500/10 border border-emerald-500/20 rounded-xl flex items-center gap-3 text-emerald-400 text-xs font-semibold">
                  <CheckCircle2 size={18} className="shrink-0" />
                  <span>{inlineSuccess}</span>
                </div>
              )}

              <form onSubmit={handleSignup} className="space-y-5">
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-text-secondary uppercase tracking-widest ml-1">Full Name</label>
                  <input
                    type="text"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="John Doe"
                    className="w-full px-5 py-3.5 bg-surface/80 border border-black/5 rounded-2xl text-text-primary font-bold focus:ring-4 focus:ring-primary/10 focus:border-primary outline-none transition-all placeholder:text-slate-300 text-sm"
                    required
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] font-black text-text-secondary uppercase tracking-widest ml-1">Email Address</label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="john@restaurant.com"
                    className="w-full px-5 py-3.5 bg-surface/80 border border-black/5 rounded-2xl text-text-primary font-bold focus:ring-4 focus:ring-primary/10 focus:border-primary outline-none transition-all placeholder:text-slate-300 text-sm"
                    required
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] font-black text-text-secondary uppercase tracking-widest ml-1">Password</label>
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full px-5 py-3.5 bg-surface/80 border border-black/5 rounded-2xl text-text-primary font-bold focus:ring-4 focus:ring-primary/10 focus:border-primary outline-none transition-all placeholder:text-slate-300 text-sm"
                    required
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-[10px] font-black text-text-secondary uppercase tracking-widest ml-1">Confirm Password</label>
                  <input
                    type="password"
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full px-5 py-3.5 bg-surface/80 border border-black/5 rounded-2xl text-text-primary font-bold focus:ring-4 focus:ring-primary/10 focus:border-primary outline-none transition-all placeholder:text-slate-300 text-sm"
                    required
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-4 bg-primary text-white rounded-2xl font-bold hover:bg-primary-hover transition-all shadow-xl shadow-primary/20 flex items-center justify-center gap-2 active:scale-[0.98] uppercase tracking-[0.2em] text-xs"
                >
                  {loading ? (
                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  ) : (
                    <>Sign Up <UserPlus className="w-4 h-4" /></>
                  )}
                </button>
              </form>

              <p className="mt-8 text-center text-[10px] font-bold uppercase tracking-widest text-slate-500">
                Already have an account? <button type="button" onClick={() => { setIsRegister(false); setInlineError(null); }} className="text-primary hover:text-primary-hover transition-colors ml-1 font-bold">Login</button>
              </p>
            </>
          ) : (
            /* ──────────────────────── Login Form ──────────────────────── */
            <>
              <div className="flex flex-col mb-8 md:mb-10">
                <h2 className="text-2xl md:text-3xl font-bold text-white tracking-tight leading-none">
                  Welcome <span className="text-purple-400">Back</span>
                </h2>
                <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mt-2">
                  Access your restaurant management hub
                </p>
              </div>

              {inlineError && (
                <div className="mb-6 px-4 py-3 bg-red-500/10 border border-red-500/20 rounded-xl flex flex-col gap-2 text-red-400 text-xs font-semibold">
                  <div className="flex items-center gap-3">
                    <AlertCircle size={18} className="shrink-0" />
                    <span>{inlineError}</span>
                  </div>
                  {inlineError.includes('No account found with this email') && (
                    <button
                      type="button"
                      onClick={() => {
                        setIsRegister(true);
                        setInlineError(null);
                      }}
                      className="mt-1 w-fit px-3 py-1.5 bg-red-500/20 hover:bg-red-500/30 text-red-200 rounded-lg text-[10px] font-black uppercase tracking-wider transition-all self-start"
                    >
                      Create New Account Now
                    </button>
                  )}
                </div>
              )}

              {inlineSuccess && (
                <div className="mb-6 px-4 py-3 bg-emerald-500/10 border border-emerald-500/20 rounded-xl flex items-center gap-3 text-emerald-400 text-xs font-semibold">
                  <CheckCircle2 size={18} className="shrink-0" />
                  <span>{inlineSuccess}</span>
                </div>
              )}

              <form onSubmit={handleLogin} className="space-y-5">
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-text-secondary uppercase tracking-widest ml-1">Email Address</label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="username@gilahouse.com"
                    className="w-full px-5 py-3.5 bg-surface/80 border border-black/5 rounded-2xl text-text-primary font-bold focus:ring-4 focus:ring-primary/10 focus:border-primary outline-none transition-all placeholder:text-slate-300 text-sm"
                    required
                  />
                </div>

                <div className="space-y-2">
                  <div className="flex justify-between items-center px-1">
                    <label className="text-[10px] font-black text-text-secondary uppercase tracking-widest">Password</label>
                  </div>
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="w-full px-5 py-3.5 bg-surface/80 border border-black/5 rounded-2xl text-text-primary font-bold focus:ring-4 focus:ring-primary/10 focus:border-primary outline-none transition-all placeholder:text-slate-300 text-sm"
                    required
                  />
                  <div className="text-right mt-1">
                    <button
                      type="button"
                      onClick={() => showToastMessage('Demo Mode: Please use the Quick Access Portals to login.', 'info')}
                      className="text-[10px] font-black text-text-secondary hover:text-primary transition-colors uppercase tracking-widest"
                    >
                      Forgot Password?
                    </button>
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full py-4 bg-primary text-white rounded-2xl font-bold hover:bg-primary-hover transition-all shadow-xl shadow-primary/20 flex items-center justify-center gap-2 active:scale-[0.98] uppercase tracking-[0.2em] text-xs"
                >
                  {loading ? (
                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  ) : (
                    <>Sign in <LogIn className="w-4 h-4" /></>
                  )}
                </button>
              </form>

              <div className="my-6 flex items-center gap-4">
                <div className="h-px flex-1 bg-black/5" />
                <span className="text-[9px] text-text-secondary uppercase font-black tracking-widest opacity-40">Or Continue With</span>
                <div className="h-px flex-1 bg-black/5" />
              </div>

              <div className="flex flex-col gap-3">
                <div id="googleSignInDiv" className="w-full flex justify-center overflow-hidden rounded-2xl" style={{ minHeight: '44px' }} />
                <button
                  type="button"
                  onClick={handleAppleLogin}
                  className="w-full py-3.5 bg-text-primary text-white border border-transparent rounded-2xl font-bold hover:bg-black/90 hover:shadow-lg transition-all flex items-center justify-center gap-3 active:scale-[0.98] group"
                >
                  <svg className="w-5 h-5 group-hover:scale-110 transition-transform fill-current" viewBox="0 0 24 24">
                    <path d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.04 2.26-.79 3.59-.76 1.05.04 2.02.43 2.75 1.15-2.28 1.41-1.92 4.67.61 5.67-.84 2.37-1.87 4.91-3.03 6.11zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z" />
                  </svg>
                  <span className="text-[11px] uppercase tracking-widest">Continue with Apple</span>
                </button>
              </div>

              <p className="mt-8 text-center text-[10px] font-bold uppercase tracking-widest text-slate-500">
                Don't have an account? <button type="button" onClick={() => { setIsRegister(true); setInlineError(null); }} className="text-primary hover:text-primary-hover transition-colors ml-1 font-bold">Sign up</button>
              </p>
            </>
          )}
        </div>
      </motion.div>
    </div>
  );
};

export default Login;
