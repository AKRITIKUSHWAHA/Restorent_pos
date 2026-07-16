import React from 'react';
import { Link } from 'react-router-dom';

const socialLinks = [
  {
    name: 'Instagram',
    href: 'https://www.instagram.com/kiaan_technology4/',
    icon: (props) => (
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
        <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
        <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
      </svg>
    )
  },
  {
    name: 'LinkedIn',
    href: 'https://www.linkedin.com/company/kiaan-technology-pvt-ltd/posts/?feedView=all',
    icon: (props) => (
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
        <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
        <rect width="4" height="12" x="2" y="9" />
        <circle cx="4" cy="4" r="2" />
      </svg>
    )
  },
  {
    name: 'YouTube',
    href: 'https://www.youtube.com/@kiaantechnology-r3p',
    icon: (props) => (
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
        <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17" />
        <polygon points="10 15 15 12 10 9" />
      </svg>
    )
  },
  {
    name: 'Website',
    href: 'https://kiaantechnology.com/',
    icon: (props) => (
      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
        <circle cx="12" cy="12" r="10" />
        <path d="M2 12h20" />
        <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
      </svg>
    )
  }
];

const footerLinks = [
  { label: 'Privacy Policy', href: '/privacy-policy' },
  { label: 'Terms & Conditions', href: '/terms' },
  { label: 'Documentation', href: '/documentation' },
  { label: 'Support Center', href: '/support' },
  { label: 'Contact Us', href: '/contact' },
];

const Footer = () => {
  return (
    <footer className="bg-[#050B1D] pt-12 md:pt-20 border-t border-white/5 relative overflow-hidden text-slate-400">
      {/* Responsive Styles */}
      <style>{`
        .footer-bottom-bar {
          border-top: 1px solid rgba(255, 255, 255, 0.08);
          background: #020b2d;
          padding: 18px 20px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          color: #a5b4d4;
          font-size: 13.5px;
          gap: 16px;
          flex-wrap: nowrap;
        }

        .footer-bottom-copy {
          flex: 1.2;
          text-align: left;
          white-space: nowrap;
          color: #a5b4d4;
        }

        .footer-bottom-powered {
          flex: 1;
          text-align: center;
          font-weight: 600;
          color: #4f6cff;
          white-space: nowrap;
        }

        .footer-bottom-links {
          flex: 1.8;
          display: flex;
          justify-content: flex-end;
          align-items: center;
          gap: 28px;
          flex-wrap: nowrap;
          white-space: nowrap;
        }

        .footer-bottom-links a {
          color: #a5b4d4;
          text-decoration: none;
          font-size: 13.5px;
          transition: color 0.25s ease;
          white-space: nowrap;
        }

        .footer-bottom-links a:hover {
          color: #ffffff;
        }

        /* Tablet: allow links to wrap gracefully */
        @media (max-width: 1024px) {
          .footer-bottom-bar {
            padding: 18px 28px;
            flex-wrap: wrap;
            gap: 12px;
          }
          .footer-bottom-links {
            flex-wrap: wrap;
            justify-content: flex-end;
            gap: 16px;
          }
        }

        /* Mobile: stack vertically, center everything */
        @media (max-width: 640px) {
          .footer-bottom-bar {
            flex-direction: column;
            align-items: center;
            text-align: center;
            padding: 20px 20px;
            gap: 14px;
          }
          .footer-bottom-copy,
          .footer-bottom-powered {
            text-align: center;
            white-space: normal;
          }
          .footer-bottom-links {
            justify-content: center;
            flex-wrap: wrap;
            gap: 12px;
          }
        }
      `}</style>

      {/* Decorative Background Glows */}
      <div className="absolute top-0 right-0 w-[30%] h-full bg-indigo-600/5 blur-[120px] rounded-full -z-10" />
      <div className="absolute bottom-0 left-0 w-[30%] h-full bg-purple-600/5 blur-[100px] rounded-full -z-10" />

      {/* Main Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 md:gap-16 pb-10 md:pb-12">
        {/* Company Info */}
        <div className="flex flex-col items-center md:items-start text-center md:text-left space-y-6">
          <Link to="/" className="flex items-center gap-3 group">
            <div className="relative w-12 h-12 flex items-center justify-center">
              <div className="absolute inset-0 bg-gradient-to-tr from-indigo-600 via-indigo-500 to-purple-500 rounded-xl blur-lg opacity-30 group-hover:opacity-60 transition-opacity" />
              <img src="/logo.png" alt="Kiaan's Restaurant" className="w-11 h-11 object-contain relative z-10 drop-shadow-lg group-hover:scale-110 transition-transform duration-300" />
            </div>
            <div className="flex flex-col">
              <span className="text-xl font-black tracking-tight text-white leading-none">
                KIAAN'S <span className="text-yellow-400">RESTAURANT</span>
              </span>
              <span className="text-[10px] font-bold uppercase tracking-[0.3em] mt-1">Restaurant Management</span>
            </div>
          </Link>
          <p className="text-slate-300 max-w-md leading-relaxed">
            The ultimate super admin platform to manage all your business softwares from one centralized, intelligent dashboard.
          </p>
          <div className="flex gap-3 justify-center md:justify-start">
            {socialLinks.map((item, i) => {
              const Icon = item.icon;
              return (
                <a
                  key={i}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 glass rounded-xl flex items-center justify-center text-slate-500 hover:text-[#FFD700] hover:border-[#FFD700]/50 transition-all active:scale-90 hover:-translate-y-1"
                  aria-label={item.name}
                >
                  <Icon className="w-[18px] h-[18px]" />
                </a>
              );
            })}
          </div>
        </div>

        {/* Quick Links */}
        <div className="space-y-4 text-center md:text-left">
          <h4 className="text-white font-black uppercase tracking-[0.3em]">Quick Links</h4>
          <ul className="space-y-2 text-slate-400">
            <li><Link to="/" className="hover:text-indigo-400 transition-colors">Home</Link></li>
            <li><Link to="#about" className="hover:text-indigo-400 transition-colors">About Us</Link></li>
            <li><Link to="#pricing" className="hover:text-indigo-400 transition-colors">Pricing</Link></li>
            <li><Link to="#blog" className="hover:text-indigo-400 transition-colors">Blog</Link></li>
            <li><Link to="#contact" className="hover:text-indigo-400 transition-colors">Contact</Link></li>
          </ul>
        </div>

        {/* Contact Us */}
        <div className="space-y-4 text-center md:text-left">
          <h4 className="text-white font-black uppercase tracking-[0.3em]">Contact Us</h4>
          <p className="text-slate-400">2341/E, Sudama Nagar, Indore, M.P.</p>
          <p className="text-slate-400">Phone: +91-97521 00980</p>
          <p className="text-slate-400">
            Email: <a href="mailto:info@kiaantechnology.com" className="underline hover:text-indigo-400">info@kiaantechnology.com</a>
          </p>
        </div>
      </div>

      {/* ── Bottom Bar ── */}
      <div className="footer-bottom-bar">
        {/* Left: Copyright */}
        <div className="footer-bottom-copy">
          © 2026 Kiaan's Restaurant. All rights reserved.
        </div>

        {/* Center: Powered By */}
        <div className="footer-bottom-powered">
          Powered by Kiaan's Restaurant
        </div>

        {/* Right: Links */}
        <div className="footer-bottom-links">
          {footerLinks.map((link) => (
            <a key={link.label} href={link.href}>
              {link.label}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
};

export default Footer;
