import { Link } from 'react-router-dom';
import { Phone, Calendar, ArrowRight } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';
import { translations } from '../../i18n/translations';
import { HOSPITAL } from '../../data/mockData';
import { doctors } from '../../data/doctors';
import HeartbeatLine from '../ui/HeartbeatLine';
import EmergencyBadge from '../ui/EmergencyBadge';
import DoctorCard from '../doctors/DoctorCard';

export default function Hero() {
  const { lang } = useLanguage();
  const t = translations[lang].hero;

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-navy via-navy-light to-navy min-h-[85vh] flex items-center">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-10 w-64 h-64 border border-white rounded-full" />
        <div className="absolute top-40 left-20 w-48 h-48 border border-white rounded-full" />
        <div className="absolute bottom-20 right-10 w-80 h-80 border border-white rounded-full" />
      </div>

      <div className="absolute inset-0 opacity-5">
        <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path d="M 40 0 L 0 0 0 40" fill="none" stroke="white" strokeWidth="0.5"/>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 py-16 md:py-24 w-full">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="text-white animate-fade-in-up">
            <div className="mb-6">
              <EmergencyBadge size="lg" />
            </div>
            <h1 className="text-3xl md:text-5xl lg:text-6xl font-extrabold leading-tight mb-4">
              {lang === 'bn' ? (
                <>ফেমাস স্পেশালাইজড<br /><span className="text-primary">হাসপাতাল এন্ড ট্রমা সেন্টার</span></>
              ) : (
                <>Famous Specialized<br /><span className="text-primary">Hospital & Trauma Center</span></>
              )}
            </h1>
            <p className="text-xl md:text-2xl font-semibold text-primary mb-2">{t.tagline}</p>
            <p className="text-gray-300 text-base md:text-lg mb-8 max-w-lg">{t.subtitle}</p>

            <div className="flex flex-wrap gap-4 mb-8">
              <a
                href={`tel:${HOSPITAL.hotline}`}
                className="inline-flex items-center gap-2 bg-primary hover:bg-primary-dark text-white font-bold px-6 py-3.5 rounded-xl shadow-lg hover:shadow-xl transition-all hover:-translate-y-0.5"
              >
                <Phone className="w-5 h-5" />
                {t.callHotline}: {HOSPITAL.hotline}
              </a>
              <Link
                to="/appointment"
                className="inline-flex items-center gap-2 bg-white hover:bg-gray-100 text-navy font-bold px-6 py-3.5 rounded-xl shadow-lg transition-all hover:-translate-y-0.5"
              >
                <Calendar className="w-5 h-5" />
                {t.bookAppointment}
              </Link>
            </div>

            <div className="text-primary">
              <HeartbeatLine />
            </div>
          </div>

          <div className="relative animate-fade-in-up stagger-2 hidden lg:block">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <img
                src="/hospital-building.svg"
                alt="Famous Hospital Building"
                className="w-full h-auto"
              />
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-navy/90 to-transparent p-6">
                <p className="text-white font-bold text-lg">ICU • CCU • NICU • HDU • Dialysis</p>
                <p className="text-primary text-sm mt-1">
                  {lang === 'bn' ? HOSPITAL.addressBn : HOSPITAL.addressEn}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0">
        <svg viewBox="0 0 1440 60" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full">
          <path d="M0 60V30C240 60 480 0 720 30C960 60 1200 0 1440 30V60H0Z" fill="#F9FAFB"/>
        </svg>
      </div>
    </section>
  );
}

export function QuickServices() {
  const { lang } = useLanguage();
  const services = [
    { id: 'icu', label: 'ICU', icon: '🫀' },
    { id: 'ccu', label: 'CCU', icon: '❤️' },
    { id: 'nicu', label: 'NICU', icon: '👶' },
    { id: 'picu', label: 'PICU', icon: '🩺' },
    { id: 'hdu', label: 'HDU', icon: '📊' },
    { id: 'dialysis', label: 'Dialysis', icon: '💧' },
    { id: 'physiotherapy', label: 'Physiotherapy', icon: '🏋️' },
  ];

  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-2xl md:text-3xl font-bold text-navy text-center mb-2">
          {lang === 'bn' ? 'আমাদের সেবাসমূহ' : 'Our Services'}
        </h2>
        <p className="text-gray-500 text-center mb-10">
          {lang === 'bn' ? 'আধুনিক চিকিৎসা সুবিধা' : 'Advanced Medical Facilities'}
        </p>
        <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-7 gap-4">
          {services.map((s, i) => (
            <Link
              key={s.id}
              to="/services"
              className="flex flex-col items-center gap-2 p-4 bg-white rounded-2xl shadow-sm hover:shadow-lg hover:-translate-y-1 transition-all border border-gray-100 group animate-fade-in-up"
              style={{ animationDelay: `${i * 0.05}s` }}
            >
              <span className="text-3xl group-hover:scale-110 transition-transform">{s.icon}</span>
              <span className="text-xs md:text-sm font-bold text-navy text-center">{s.label}</span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

export function FeaturedDoctors() {
  const { lang } = useLanguage();
  const featured = doctors.filter((d) => d.featured);

  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex justify-between items-end mb-10">
          <div>
            <h2 className="text-2xl md:text-3xl font-bold text-navy mb-2">
              {lang === 'bn' ? 'আমাদের বিশেষজ্ঞ ডাক্তার' : 'Our Specialist Doctors'}
            </h2>
            <p className="text-gray-500">
              {lang === 'bn' ? 'অভিজ্ঞ ও যোগ্য চিকিৎসক' : 'Experienced & Qualified Physicians'}
            </p>
          </div>
          <Link to="/doctors" className="hidden sm:flex items-center gap-1 text-primary font-semibold hover:gap-2 transition-all">
            {translations[lang].common.viewAll} <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {featured.map((doctor) => (
            <DoctorCard key={doctor.id} doctor={doctor} lang={lang} />
          ))}
        </div>
      </div>
    </section>
  );
}

export function AboutSection() {
  const { lang } = useLanguage();

  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-2xl md:text-3xl font-bold text-navy mb-4">
              {lang === 'bn' ? 'আমাদের সম্পর্কে' : 'About Our Hospital'}
            </h2>
            <p className="text-gray-600 leading-relaxed mb-4">
              {lang === 'bn'
                ? 'ফেমাস স্পেশালাইজড হাসপাতাল এন্ড ট্রমা সেন্টার চাঁদপুরের একটি আধুনিক ও বিশ্বমানের চিকিৎসা প্রতিষ্ঠান। আমরা আইসিইউ, সিসিইউ, এনআইসিইউ, পিআইসিইউ, এইচডিইউ, ডায়ালাইসিস ও ফিজিওথেরাপি সহ সম্পূর্ণ বিশেষায়িত সেবা প্রদান করি।'
                : 'Famous Specialized Hospital & Trauma Center is a modern, world-class healthcare facility in Chandpur. We provide comprehensive specialized services including ICU, CCU, NICU, PICU, HDU, Dialysis, and Physiotherapy.'}
            </p>
            <p className="text-gray-600 leading-relaxed mb-6">
              {lang === 'bn'
                ? '২৪/৭ জরুরি ও ট্রমা সেন্টার, অভিজ্ঞ চিকিৎসক ও আধুনিক সরঞ্জাম — আপনার স্বাস্থ্য আমাদের সর্বোচ্চ অগ্রাধিকার।'
                : 'With 24/7 emergency and trauma center, experienced doctors, and modern equipment — your health is our top priority.'}
            </p>
            <div className="grid grid-cols-2 gap-4">
              {[
                { num: '24/7', label: lang === 'bn' ? 'জরুরি সেবা' : 'Emergency' },
                { num: '7+', label: lang === 'bn' ? 'বিশেষ ইউনিট' : 'Special Units' },
                { num: '3+', label: lang === 'bn' ? 'বিশেষজ্ঞ ডাক্তার' : 'Specialists' },
                { num: '100%', label: lang === 'bn' ? 'নিবেদিত সেবা' : 'Dedicated Care' },
              ].map((stat) => (
                <div key={stat.label} className="bg-white rounded-xl p-4 text-center shadow-sm">
                  <p className="text-2xl font-extrabold text-primary">{stat.num}</p>
                  <p className="text-sm text-gray-500">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="relative">
            <div className="bg-primary rounded-2xl p-8 text-white shadow-xl">
              <EmergencyBadge size="md" />
              <h3 className="text-xl font-bold mt-6 mb-3">
                {lang === 'bn' ? 'সেবার প্রতি ভীষণ মনোযোগী' : 'Very Attentive to Service'}
              </h3>
              <p className="text-orange-100 leading-relaxed">
                {lang === 'bn'
                  ? 'জিকু টাওয়ার, কুমিল্লা রোড, চাঁদপুর — সহজে accessible অবস্থানে আধুনিক চিকিৎসা সুবিধা।'
                  : 'Located at Zico Tower, Comilla Road, Chandpur — easily accessible modern healthcare.'}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function AppointmentCTA() {
  const { lang } = useLanguage();

  return (
    <section className="py-16">
      <div className="max-w-7xl mx-auto px-4">
        <div className="bg-gradient-to-r from-primary to-primary-dark rounded-3xl p-8 md:p-12 text-white text-center shadow-xl relative overflow-hidden">
          <div className="absolute inset-0 opacity-10">
            <HeartbeatLine className="absolute bottom-0 left-0 right-0 text-white" />
          </div>
          <div className="relative">
            <h2 className="text-2xl md:text-4xl font-bold mb-4">
              {lang === 'bn' ? 'আজই আপনার অ্যাপয়েন্টমেন্ট বুক করুন' : 'Book Your Appointment Today'}
            </h2>
            <p className="text-orange-100 mb-8 max-w-xl mx-auto">
              {lang === 'bn'
                ? 'অনলাইনে সহজেই অ্যাপয়েন্টমেন্ট বুক করুন অথবা সিরিয়াল চেক করুন।'
                : 'Easily book appointments online or check your serial status.'}
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link to="/appointment" className="bg-white text-primary font-bold px-8 py-3.5 rounded-xl hover:bg-gray-100 transition-colors shadow-lg">
                {lang === 'bn' ? 'অ্যাপয়েন্টমেন্ট বুক' : 'Book Appointment'}
              </Link>
              <Link to="/serial" className="border-2 border-white text-white font-bold px-8 py-3.5 rounded-xl hover:bg-white/10 transition-colors">
                {lang === 'bn' ? 'সিরিয়াল দেখুন' : 'Check Serial'}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
