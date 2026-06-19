import { Link, useLocation } from 'react-router-dom';
import { useState } from 'react';
import { Menu, X, Phone, Globe } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { translations } from '../../i18n/translations';
import { HOSPITAL } from '../../data/mockData';
import EmergencyBadge from '../ui/EmergencyBadge';

const navLinks = [
  { to: '/', key: 'home' },
  { to: '/doctors', key: 'doctors' },
  { to: '/services', key: 'services' },
  { to: '/appointment', key: 'appointment' },
  { to: '/serial', key: 'serial' },
  { to: '/reports', key: 'reports' },
  { to: '/contact', key: 'contact' },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const { lang, toggle } = useLanguage();
  const location = useLocation();
  const t = translations[lang].nav;

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md shadow-sm border-b border-gray-100">
      <div className="bg-navy text-white text-xs py-1.5 hidden sm:block">
        <div className="max-w-7xl mx-auto px-4 flex justify-between items-center">
          <span>{lang === 'bn' ? HOSPITAL.addressBn : HOSPITAL.addressEn}</span>
          <div className="flex items-center gap-4">
            <a href={`tel:${HOSPITAL.hotline}`} className="flex items-center gap-1 hover:text-primary transition-colors">
              <Phone className="w-3 h-3" />
              Hotline: {HOSPITAL.hotline}
            </a>
            <a href={`tel:${HOSPITAL.serial}`} className="hover:text-primary transition-colors">
              Serial: {HOSPITAL.serial}
            </a>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between h-16 md:h-18">
          <Link to="/" className="flex items-center gap-3 group" onClick={() => setOpen(false)}>
            <div className="w-10 h-10 md:w-12 md:h-12 bg-primary rounded-full flex items-center justify-center shadow-md group-hover:scale-105 transition-transform">
              <svg viewBox="0 0 24 24" className="w-6 h-6 text-white" fill="currentColor">
                <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
              </svg>
            </div>
            <div className="hidden sm:block">
              <p className="font-bold text-navy text-sm md:text-base leading-tight">
                {lang === 'bn' ? 'ফেমাস স্পেশালাইজড' : 'Famous Specialized'}
              </p>
              <p className="text-xs text-gray-500">
                {lang === 'bn' ? 'হাসপাতাল এন্ড ট্রমা সেন্টার' : 'Hospital & Trauma Center'}
              </p>
            </div>
          </Link>

          <nav className="hidden lg:flex items-center gap-1">
            {navLinks.map(({ to, key }) => (
              <Link
                key={to}
                to={to}
                className={`px-3 py-2 rounded-lg text-sm font-medium transition-all ${
                  location.pathname === to
                    ? 'bg-primary text-white shadow-md'
                    : 'text-navy hover:bg-orange-50 hover:text-primary'
                }`}
              >
                {t[key]}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <button
              onClick={toggle}
              className="flex items-center gap-1 px-3 py-1.5 rounded-lg border border-gray-200 text-sm font-medium text-navy hover:border-primary hover:text-primary transition-colors"
            >
              <Globe className="w-4 h-4" />
              {lang === 'bn' ? 'EN' : 'বাং'}
            </button>
            <div className="hidden md:block">
              <EmergencyBadge size="sm" />
            </div>
            <button
              className="lg:hidden p-2 rounded-lg hover:bg-gray-100 text-navy"
              onClick={() => setOpen(!open)}
              aria-label="Toggle menu"
            >
              {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {open && (
        <div className="lg:hidden border-t border-gray-100 bg-white animate-fade-in">
          <nav className="max-w-7xl mx-auto px-4 py-4 flex flex-col gap-1">
            {navLinks.map(({ to, key }) => (
              <Link
                key={to}
                to={to}
                onClick={() => setOpen(false)}
                className={`px-4 py-3 rounded-lg text-sm font-medium transition-all ${
                  location.pathname === to
                    ? 'bg-primary text-white'
                    : 'text-navy hover:bg-orange-50'
                }`}
              >
                {t[key]}
              </Link>
            ))}
            <div className="pt-2 px-4">
              <EmergencyBadge />
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
