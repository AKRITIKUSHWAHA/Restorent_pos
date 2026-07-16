import React, { useState, useEffect } from 'react';

const PROJECT_NAME = "Kiaan's Restaurant POS";
const SUPPORT_NUMBER = "917879098553";

const WhatsAppLeadModal = ({ isOpen, onClose }) => {
  const [form, setForm] = useState({ name: '', phone: '', message: `Hello, I would like to know more about the project — ${PROJECT_NAME}. Can you please provide details?` });
  const [errors, setErrors] = useState({});
  const [sending, setSending] = useState(false);

  // Reset form when modal opens
  useEffect(() => {
    if (isOpen) {
      setForm({ name: '', phone: '', message: `Hello, I would like to know more about the project — ${PROJECT_NAME}. Can you please provide details?` });
      setErrors({});
      setSending(false);
    }
  }, [isOpen]);

  // Close on Escape key
  useEffect(() => {
    const handleKey = (e) => { if (e.key === 'Escape') onClose(); };
    if (isOpen) window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isOpen, onClose]);

  const validate = () => {
    const newErrors = {};
    if (!form.name.trim()) newErrors.name = 'Name is required';
    if (!form.phone.trim()) {
      newErrors.phone = 'Phone number is required';
    } else if (!/^[6-9]\d{9}$/.test(form.phone.trim())) {
      newErrors.phone = 'Please enter a valid 10-digit number';
    }
    return newErrors;
  };

  const handleSend = () => {
    const validation = validate();
    if (Object.keys(validation).length > 0) { setErrors(validation); return; }

    setSending(true);

    const fullMessage = `Hi, I'm ${form.name.trim()}.\nPhone: +91${form.phone.trim()}\n\n${form.message}`;
    const encoded = encodeURIComponent(fullMessage);
    const url = `https://wa.me/${SUPPORT_NUMBER}?text=${encoded}`;

    setTimeout(() => {
      window.open(url, '_blank', 'noopener,noreferrer');
      setSending(false);
      onClose();
    }, 500);
  };

  if (!isOpen) return null;

  return (
    <>
      {/* Backdrop */}
      <div
        onClick={onClose}
        style={{
          position: 'fixed', inset: 0,
          background: 'rgba(0,0,0,0.65)',
          backdropFilter: 'blur(6px)',
          zIndex: 200,
          animation: 'waFadeIn 0.2s ease',
        }}
      />

      {/* Modal */}
      <div style={{
        position: 'fixed',
        top: '50%', left: '50%',
        transform: 'translate(-50%, -50%)',
        zIndex: 201,
        width: 'min(92vw, 420px)',
        background: 'linear-gradient(135deg, #1a1a2e 0%, #16213e 60%, #0f3460 100%)',
        border: '1px solid rgba(99,102,241,0.3)',
        borderRadius: '20px',
        padding: '2rem',
        boxShadow: '0 25px 60px rgba(0,0,0,0.5), 0 0 0 1px rgba(255,255,255,0.05)',
        animation: 'waSlideUp 0.3s cubic-bezier(0.34,1.56,0.64,1)',
      }}>

        {/* Header */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.5rem' }}>
          {/* WA Icon */}
          <div style={{
            width: 48, height: 48, borderRadius: '50%',
            background: '#25D366',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            flexShrink: 0,
            boxShadow: '0 4px 16px rgba(37,211,102,0.4)',
          }}>
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" width="26" height="26" fill="white">
              <path d="M16 3C8.82 3 3 8.82 3 16c0 2.48.71 4.8 1.94 6.76L3 29l6.43-1.91A13 13 0 0 0 16 29c7.18 0 13-5.82 13-13S23.18 3 16 3zm0 23.8a10.77 10.77 0 0 1-5.5-1.51l-.39-.23-4.06 1.2 1.17-3.96-.26-.41A10.74 10.74 0 0 1 5.2 16C5.2 10.04 10.04 5.2 16 5.2S26.8 10.04 26.8 16 21.96 26.8 16 26.8zm5.93-8.04c-.32-.16-1.9-.94-2.2-1.04-.29-.11-.5-.16-.71.16-.21.32-.82 1.04-1 1.26-.18.21-.37.24-.69.08-.32-.16-1.35-.5-2.57-1.59-.95-.85-1.59-1.9-1.78-2.22-.18-.32-.02-.5.14-.66.14-.14.32-.37.48-.56.16-.19.21-.32.32-.53.11-.21.05-.4-.03-.56-.08-.16-.71-1.71-.97-2.34-.26-.61-.52-.53-.71-.54h-.6c-.21 0-.54.08-.82.4-.29.32-1.1 1.07-1.1 2.61s1.12 3.03 1.28 3.24c.16.21 2.2 3.36 5.34 4.72.75.32 1.33.51 1.78.65.75.24 1.43.21 1.97.13.6-.09 1.9-.78 2.17-1.53.27-.75.27-1.4.19-1.53-.08-.13-.29-.21-.61-.37z"/>
            </svg>
          </div>
          <div>
            <h2 style={{ margin: 0, fontSize: '1.1rem', fontWeight: 700, color: '#fff' }}>
              WhatsApp Support
            </h2>
            <p style={{ margin: 0, fontSize: '0.78rem', color: 'rgba(255,255,255,0.5)' }}>
              {PROJECT_NAME}
            </p>
          </div>

          {/* Close btn */}
          <button
            onClick={onClose}
            style={{
              marginLeft: 'auto', background: 'rgba(255,255,255,0.08)',
              border: 'none', borderRadius: '50%', width: 32, height: 32,
              cursor: 'pointer', display: 'flex', alignItems: 'center',
              justifyContent: 'center', color: 'rgba(255,255,255,0.6)',
              transition: 'background 0.2s',
            }}
            onMouseEnter={e => e.currentTarget.style.background = 'rgba(255,255,255,0.18)'}
            onMouseLeave={e => e.currentTarget.style.background = 'rgba(255,255,255,0.08)'}
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round"><path d="M18 6 6 18M6 6l12 12"/></svg>
          </button>
        </div>

        {/* Form */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>

          {/* Name */}
          <div>
            <label style={{ display: 'block', fontSize: '0.8rem', color: 'rgba(255,255,255,0.6)', marginBottom: '0.4rem' }}>
              Your Name *
            </label>
            <input
              type="text"
              placeholder="e.g. John Smith"
              value={form.name}
              onChange={e => { setForm(p => ({ ...p, name: e.target.value })); setErrors(p => ({ ...p, name: '' })); }}
              style={{
                width: '100%', boxSizing: 'border-box',
                padding: '0.65rem 0.9rem',
                background: 'rgba(255,255,255,0.07)',
                border: errors.name ? '1px solid #f87171' : '1px solid rgba(255,255,255,0.12)',
                borderRadius: '10px', color: '#fff',
                fontSize: '0.9rem', outline: 'none',
                transition: 'border 0.2s',
              }}
              onFocus={e => e.target.style.border = '1px solid rgba(99,102,241,0.7)'}
              onBlur={e => e.target.style.border = errors.name ? '1px solid #f87171' : '1px solid rgba(255,255,255,0.12)'}
            />
            {errors.name && <p style={{ margin: '0.3rem 0 0', fontSize: '0.75rem', color: '#f87171' }}>{errors.name}</p>}
          </div>

          {/* Phone */}
          <div>
            <label style={{ display: 'block', fontSize: '0.8rem', color: 'rgba(255,255,255,0.6)', marginBottom: '0.4rem' }}>
              Phone Number *
            </label>
            <div style={{ display: 'flex', gap: '0.5rem' }}>
              <span style={{
                padding: '0.65rem 0.75rem', background: 'rgba(255,255,255,0.07)',
                border: '1px solid rgba(255,255,255,0.12)', borderRadius: '10px',
                color: 'rgba(255,255,255,0.5)', fontSize: '0.9rem', flexShrink: 0,
              }}>+91</span>
              <input
                type="tel"
                maxLength={10}
                placeholder="10-digit number"
                value={form.phone}
                onChange={e => { setForm(p => ({ ...p, phone: e.target.value.replace(/\D/g, '') })); setErrors(p => ({ ...p, phone: '' })); }}
                style={{
                  flex: 1, padding: '0.65rem 0.9rem',
                  background: 'rgba(255,255,255,0.07)',
                  border: errors.phone ? '1px solid #f87171' : '1px solid rgba(255,255,255,0.12)',
                  borderRadius: '10px', color: '#fff',
                  fontSize: '0.9rem', outline: 'none',
                  transition: 'border 0.2s',
                }}
                onFocus={e => e.target.style.border = '1px solid rgba(99,102,241,0.7)'}
                onBlur={e => e.target.style.border = errors.phone ? '1px solid #f87171' : '1px solid rgba(255,255,255,0.12)'}
              />
            </div>
            {errors.phone && <p style={{ margin: '0.3rem 0 0', fontSize: '0.75rem', color: '#f87171' }}>{errors.phone}</p>}
          </div>

          {/* Message */}
          <div>
            <label style={{ display: 'block', fontSize: '0.8rem', color: 'rgba(255,255,255,0.6)', marginBottom: '0.4rem' }}>
              Message
            </label>
            <textarea
              rows={3}
              value={form.message}
              onChange={e => setForm(p => ({ ...p, message: e.target.value }))}
              style={{
                width: '100%', boxSizing: 'border-box',
                padding: '0.65rem 0.9rem',
                background: 'rgba(255,255,255,0.07)',
                border: '1px solid rgba(255,255,255,0.12)',
                borderRadius: '10px', color: '#fff',
                fontSize: '0.85rem', outline: 'none', resize: 'vertical',
                transition: 'border 0.2s', lineHeight: 1.5,
              }}
              onFocus={e => e.target.style.border = '1px solid rgba(99,102,241,0.7)'}
              onBlur={e => e.target.style.border = '1px solid rgba(255,255,255,0.12)'}
            />
          </div>

          {/* Send Button */}
          <button
            onClick={handleSend}
            disabled={sending}
            style={{
              width: '100%', padding: '0.8rem',
              background: sending ? 'rgba(37,211,102,0.5)' : 'linear-gradient(135deg, #25D366, #128C7E)',
              border: 'none', borderRadius: '12px',
              color: '#fff', fontWeight: 700, fontSize: '1rem',
              cursor: sending ? 'not-allowed' : 'pointer',
              display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '0.5rem',
              boxShadow: '0 4px 20px rgba(37,211,102,0.35)',
              transition: 'transform 0.15s, box-shadow 0.15s',
            }}
            onMouseEnter={e => { if (!sending) { e.currentTarget.style.transform = 'translateY(-1px)'; e.currentTarget.style.boxShadow = '0 6px 24px rgba(37,211,102,0.5)'; } }}
            onMouseLeave={e => { e.currentTarget.style.transform = 'translateY(0)'; e.currentTarget.style.boxShadow = '0 4px 20px rgba(37,211,102,0.35)'; }}
          >
            {sending ? (
              <>
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" style={{ animation: 'waSpin 1s linear infinite' }}><path d="M21 12a9 9 0 1 1-6.219-8.56"/></svg>
                Opening WhatsApp...
              </>
            ) : (
              <>
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" width="20" height="20" fill="white">
                  <path d="M16 3C8.82 3 3 8.82 3 16c0 2.48.71 4.8 1.94 6.76L3 29l6.43-1.91A13 13 0 0 0 16 29c7.18 0 13-5.82 13-13S23.18 3 16 3zm0 23.8a10.77 10.77 0 0 1-5.5-1.51l-.39-.23-4.06 1.2 1.17-3.96-.26-.41A10.74 10.74 0 0 1 5.2 16C5.2 10.04 10.04 5.2 16 5.2S26.8 10.04 26.8 16 21.96 26.8 16 26.8zm5.93-8.04c-.32-.16-1.9-.94-2.2-1.04-.29-.11-.5-.16-.71.16-.21.32-.82 1.04-1 1.26-.18.21-.37.24-.69.08-.32-.16-1.35-.5-2.57-1.59-.95-.85-1.59-1.9-1.78-2.22-.18-.32-.02-.5.14-.66.14-.14.32-.37.48-.56.16-.19.21-.32.32-.53.11-.21.05-.4-.03-.56-.08-.16-.71-1.71-.97-2.34-.26-.61-.52-.53-.71-.54h-.6c-.21 0-.54.08-.82.4-.29.32-1.1 1.07-1.1 2.61s1.12 3.03 1.28 3.24c.16.21 2.2 3.36 5.34 4.72.75.32 1.33.51 1.78.65.75.24 1.43.21 1.97.13.6-.09 1.9-.78 2.17-1.53.27-.75.27-1.4.19-1.53-.08-.13-.29-.21-.61-.37z"/>
                </svg>
                Send via WhatsApp
              </>
            )}
          </button>

          <p style={{ textAlign: 'center', fontSize: '0.73rem', color: 'rgba(255,255,255,0.3)', margin: 0 }}>
            🔒 Your information is safe with us
          </p>
        </div>
      </div>

      {/* Keyframes */}
      <style>{`
        @keyframes waFadeIn { from { opacity: 0; } to { opacity: 1; } }
        @keyframes waSlideUp { from { opacity: 0; transform: translate(-50%, -40%); } to { opacity: 1; transform: translate(-50%, -50%); } }
        @keyframes waSpin { to { transform: rotate(360deg); } }
        input::placeholder, textarea::placeholder { color: rgba(255,255,255,0.25); }
      `}</style>
    </>
  );
};

export default WhatsAppLeadModal;
