import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, Share2, Video } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { translations } from '../../i18n/translations';
import { HOSPITAL } from '../../data/mockData';

export default function Footer() {
  const { lang } = useLanguage();
  const t = translations[lang].footer;

  const links = [
    { to: '/', label: translations[lang].nav.home },
    { to: '/doctors', label: translations[lang].nav.doctors },
    { to: '/services', label: translations[lang].nav.services },
    { to: '/appointment', label: translations[lang].nav.appointment },
    { to: '/contact', label: translations[lang].nav.contact },
  ];

  return (
    <footer className="bg-navy text-white">
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center">
                <svg viewBox="0 0 24 24" className="w-7 h-7 text-white" fill="currentColor">
                  <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z"/>
                </svg>
              </div>
              <div>
                <p className="font-bold text-sm leading-tight">
                  {lang === 'bn' ? HOSPITAL.nameBn : HOSPITAL.nameEn}
                </p>
              </div>
            </div>
            <p className="text-gray-300 text-sm leading-relaxed">
              {lang === 'bn'
                ? 'চাঁদপুরের শীর্ষস্থানীয় বিশেষায়িত হাসপাতাল — আইসিইউ, সিসিইউ, এনআইসিইউ সহ ২৪/৭ জরুরি সেবা।'
                : 'Chandpur\'s leading specialized hospital — ICU, CCU, NICU with 24/7 emergency services.'}
            </p>
          </div>

          <div>
            <h3 className="font-bold text-primary mb-4">{t.quickLinks}</h3>
            <ul className="space-y-2">
              {links.map(({ to, label }) => (
                <li key={to}>
                  <Link to={to} className="text-gray-300 hover:text-primary text-sm transition-colors">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-bold text-primary mb-4">{t.contactUs}</h3>
            <ul className="space-y-3 text-sm text-gray-300">
              <li className="flex items-start gap-2">
                <MapPin className="w-4 h-4 mt-0.5 shrink-0 text-primary" />
                {lang === 'bn' ? HOSPITAL.addressBn : HOSPITAL.addressEn}
              </li>
              <li className="flex items-center gap-2">
                <Phone className="w-4 h-4 shrink-0 text-primary" />
                <div>
                  <p>Hotline: <a href={`tel:${HOSPITAL.hotline}`} className="hover:text-primary">{HOSPITAL.hotline}</a></p>
                  <p>Serial: <a href={`tel:${HOSPITAL.serial}`} className="hover:text-primary">{HOSPITAL.serial}</a></p>
                </div>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4 shrink-0 text-primary" />
                <a href={`mailto:${HOSPITAL.email}`} className="hover:text-primary">{HOSPITAL.email}</a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-bold text-primary mb-4">{t.followUs}</h3>
            <div className="flex gap-3 mb-4">
              <a href="#" className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-primary transition-colors" aria-label="Facebook">
                <Share2 className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 bg-white/10 rounded-full flex items-center justify-center hover:bg-primary transition-colors" aria-label="YouTube">
                <Video className="w-5 h-5" />
              </a>
            </div>
            <div className="rounded-xl overflow-hidden h-36 border border-white/10">
              <iframe
                title="Hospital Location"
                src={HOSPITAL.mapEmbed}
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 mt-10 pt-6 text-center text-sm text-gray-400">
          <p>&copy; {new Date().getFullYear()} {HOSPITAL.nameEn}. {t.rights}</p>
        </div>
      </div>
    </footer>
  );
}
