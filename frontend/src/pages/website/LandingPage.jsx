import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import HowItWorks from './components/HowItWorks';
import Features from './components/Features';
import Showcase from './components/Showcase';
import Security from './components/Security';
import Pricing from './components/Pricing';
import Testimonials from './components/Testimonials';
import BenefitsSection from './components/BenefitsSection';
import FinalCTA from './components/FinalCTA';
import Contact from './components/Contact';
import Footer from './components/Footer';
import Loader from './components/Loader';
import RequestDemoModal from './components/RequestDemoModal';
import WhatsAppLeadModal from './components/WhatsAppLeadModal';

const LandingPage = () => {
  const [loading, setLoading] = useState(true);
  const [isDemoModalOpen, setIsDemoModalOpen] = useState(false);
  const [isWhatsAppModalOpen, setIsWhatsAppModalOpen] = useState(false);

  useEffect(() => {
    // Dynamic palette settings for Landing Page (#6366F1, #8B5CF6, #06B6D4)
    const originalPrimary = document.documentElement.style.getPropertyValue('--color-primary');
    const originalSecondary = document.documentElement.style.getPropertyValue('--color-secondary');
    const originalAccent = document.documentElement.style.getPropertyValue('--color-accent');

    document.documentElement.style.setProperty('--color-primary', '#6366F1');
    document.documentElement.style.setProperty('--color-secondary', '#8B5CF6');
    document.documentElement.style.setProperty('--color-accent', '#06B6D4');

    // Simulate loading
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1500);
    
    return () => {
      clearTimeout(timer);
      // Restore original dashboard colors on unmount
      if (originalPrimary) document.documentElement.style.setProperty('--color-primary', originalPrimary);
      if (originalSecondary) document.documentElement.style.setProperty('--color-secondary', originalSecondary);
      if (originalAccent) document.documentElement.style.setProperty('--color-accent', originalAccent);
    };
  }, []);

  if (loading) return <Loader />;

  return (
    <div className="bg-background-deep text-text-soft selection:bg-indigo-500/30 min-h-screen overflow-x-hidden selection:text-white">
      <Navbar />
      <main>
        <HeroSection onBookDemoClick={() => setIsDemoModalOpen(true)} />
        <Features />
        <HowItWorks />
        <Showcase />
        <Security />
        <Pricing />
        <Testimonials />
        <BenefitsSection />
        <Contact onBookDemoClick={() => setIsDemoModalOpen(true)} />
        <FinalCTA />
      </main>
      <Footer />

      <RequestDemoModal isOpen={isDemoModalOpen} onClose={() => setIsDemoModalOpen(false)} />

      {/* WhatsApp Lead Modal */}
      <WhatsAppLeadModal isOpen={isWhatsAppModalOpen} onClose={() => setIsWhatsAppModalOpen(false)} />

      {/* WhatsApp Floating Button */}
      <button
        onClick={() => setIsWhatsAppModalOpen(true)}
        title="WhatsApp Support"
        style={{
          position: 'fixed',
          bottom: '5rem',
          right: '1rem',
          zIndex: 60,
          width: '3.25rem',
          height: '3.25rem',
          borderRadius: '50%',
          backgroundColor: '#25D366',
          border: 'none',
          cursor: 'pointer',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          boxShadow: '0 4px 24px rgba(37,211,102,0.45)',
          transition: 'transform 0.2s, box-shadow 0.2s',
        }}
        onMouseEnter={e => { e.currentTarget.style.transform = 'scale(1.12)'; e.currentTarget.style.boxShadow = '0 6px 32px rgba(37,211,102,0.65)'; }}
        onMouseLeave={e => { e.currentTarget.style.transform = 'scale(1)'; e.currentTarget.style.boxShadow = '0 4px 24px rgba(37,211,102,0.45)'; }}
      >
        {/* Pulse ring */}
        <span style={{
          position: 'absolute',
          width: '100%',
          height: '100%',
          borderRadius: '50%',
          backgroundColor: 'rgba(37,211,102,0.35)',
          animation: 'waPulseRing 2s infinite',
          pointerEvents: 'none',
        }} />
        {/* WhatsApp SVG Icon */}
        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" width="30" height="30" fill="white">
          <path d="M16 3C8.82 3 3 8.82 3 16c0 2.48.71 4.8 1.94 6.76L3 29l6.43-1.91A13 13 0 0 0 16 29c7.18 0 13-5.82 13-13S23.18 3 16 3zm0 23.8a10.77 10.77 0 0 1-5.5-1.51l-.39-.23-4.06 1.2 1.17-3.96-.26-.41A10.74 10.74 0 0 1 5.2 16C5.2 10.04 10.04 5.2 16 5.2S26.8 10.04 26.8 16 21.96 26.8 16 26.8zm5.93-8.04c-.32-.16-1.9-.94-2.2-1.04-.29-.11-.5-.16-.71.16-.21.32-.82 1.04-1 1.26-.18.21-.37.24-.69.08-.32-.16-1.35-.5-2.57-1.59-.95-.85-1.59-1.9-1.78-2.22-.18-.32-.02-.5.14-.66.14-.14.32-.37.48-.56.16-.19.21-.32.32-.53.11-.21.05-.4-.03-.56-.08-.16-.71-1.71-.97-2.34-.26-.61-.52-.53-.71-.54h-.6c-.21 0-.54.08-.82.4-.29.32-1.1 1.07-1.1 2.61s1.12 3.03 1.28 3.24c.16.21 2.2 3.36 5.34 4.72.75.32 1.33.51 1.78.65.75.24 1.43.21 1.97.13.6-.09 1.9-.78 2.17-1.53.27-.75.27-1.4.19-1.53-.08-.13-.29-.21-.61-.37z"/>
        </svg>
      </button>

      {/* keyframes for WhatsApp pulse */}
      <style>{`
        @keyframes waPulseRing {
          0% { transform: scale(1); opacity: 0.7; }
          70% { transform: scale(1.5); opacity: 0; }
          100% { transform: scale(1.5); opacity: 0; }
        }
      `}</style>

      {/* Scroll to Top Button */}
      <button 
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        className="fixed bottom-4 right-4 md:bottom-8 md:right-8 w-10 h-10 md:w-14 md:h-14 glass rounded-xl md:rounded-2xl flex items-center justify-center text-indigo-400 hover:text-white hover:scale-110 active:scale-90 transition-all z-[60] shadow-2xl border-white/10 hover:border-indigo-500/50"
      >
        <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"><path d="m18 15-6-6-6 6"/></svg>
      </button>
    </div>
  );
};

export default LandingPage;

