import { useState, useEffect, useCallback } from 'react';
import { Search, RefreshCw, Clock, User, Hash } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useToast } from '../context/ToastContext';
import { findSerial, mockSerials } from '../data/mockData';
import { getDoctorById } from '../data/doctors';
import { formatDate } from '../utils/helpers';

const STATUS_CONFIG = {
  waiting: {
    labelBn: 'অপেক্ষমাণ',
    labelEn: 'Waiting',
    emoji: '🟡',
    color: 'bg-yellow-100 text-yellow-800 border-yellow-200',
  },
  called: {
    labelBn: 'ডাকা হয়েছে',
    labelEn: 'Called',
    emoji: '🟢',
    color: 'bg-green-100 text-green-800 border-green-200',
  },
  completed: {
    labelBn: 'সম্পন্ন',
    labelEn: 'Completed',
    emoji: '✅',
    color: 'bg-blue-100 text-blue-800 border-blue-200',
  },
};

export default function Serial() {
  const { lang } = useLanguage();
  const { addToast } = useToast();
  const [query, setQuery] = useState('');
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [lastRefresh, setLastRefresh] = useState(new Date());

  const search = useCallback(() => {
    if (!query.trim()) {
      addToast(lang === 'bn' ? 'ফোন বা সিরিয়াল নম্বর দিন' : 'Enter phone or serial number', 'error');
      return;
    }
    setLoading(true);
    setTimeout(() => {
      const found = findSerial(query);
      setResult(found || null);
      setLoading(false);
      if (!found) {
        addToast(lang === 'bn' ? 'কোনো সিরিয়াল পাওয়া যায়নি' : 'No serial found', 'error');
      }
    }, 500);
  }, [query, lang, addToast]);

  useEffect(() => {
    if (!result) return;
    const interval = setInterval(() => {
      const updated = findSerial(result.serialNumber);
      if (updated) {
        setResult({ ...updated });
        setLastRefresh(new Date());
      }
    }, 30000);
    return () => clearInterval(interval);
  }, [result]);

  const doctor = result ? getDoctorById(result.doctorId) : null;
  const status = result ? STATUS_CONFIG[result.status] : null;

  return (
    <div className="py-12 md:py-16">
      <div className="max-w-2xl mx-auto px-4">
        <div className="text-center mb-10">
          <h1 className="text-3xl md:text-4xl font-bold text-navy mb-3">
            {lang === 'bn' ? 'সিরিয়াল স্ট্যাটাস' : 'Serial Status'}
          </h1>
          <p className="text-gray-500">
            {lang === 'bn' ? 'আপনার সিরিয়াল ও অপেক্ষার সময় দেখুন' : 'Check your serial and wait time'}
          </p>
        </div>

        <div className="bg-white rounded-2xl shadow-lg p-6 md:p-8 border border-gray-100 mb-8">
          <div className="flex gap-3">
            <div className="relative flex-1">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && search()}
                placeholder={lang === 'bn' ? 'ফোন নম্বর বা সিরিয়াল (SL-2026-0042)' : 'Phone or Serial (SL-2026-0042)'}
                className="w-full pl-12 pr-4 py-3.5 rounded-xl border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none"
              />
            </div>
            <button
              onClick={search}
              disabled={loading}
              className="bg-primary hover:bg-primary-dark text-white font-bold px-6 py-3.5 rounded-xl transition-colors disabled:opacity-60"
            >
              {loading ? '...' : (lang === 'bn' ? 'খুঁজুন' : 'Search')}
            </button>
          </div>
          <p className="text-xs text-gray-400 mt-3">
            {lang === 'bn' ? 'ডেমো: 01712345678 বা SL-2026-0042' : 'Demo: 01712345678 or SL-2026-0042'}
          </p>
        </div>

        {result && doctor && status && (
          <div className="bg-white rounded-2xl shadow-lg border border-gray-100 overflow-hidden animate-fade-in-up">
            <div className="bg-navy text-white p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-300 text-sm">{lang === 'bn' ? 'সিরিয়াল নম্বর' : 'Serial Number'}</p>
                  <p className="text-2xl font-extrabold text-primary">{result.serialNumber}</p>
                </div>
                <div className={`px-4 py-2 rounded-full border font-semibold text-sm flex items-center gap-2 ${status.color}`}>
                  {result.status === 'called' && (
                    <span className="w-2.5 h-2.5 bg-green-500 rounded-full animate-pulse-dot" />
                  )}
                  <span>{status.emoji} {lang === 'bn' ? status.labelBn : status.labelEn}</span>
                </div>
              </div>
            </div>

            <div className="p-6 space-y-4">
              {[
                { icon: User, label: lang === 'bn' ? 'রোগী' : 'Patient', value: result.patientName },
                { icon: User, label: lang === 'bn' ? 'ডাক্তার' : 'Doctor', value: lang === 'bn' ? doctor.nameBn : doctor.nameEn },
                { icon: Hash, label: lang === 'bn' ? 'সারিতে অবস্থান' : 'Queue Position', value: result.status === 'completed' ? '—' : `#${result.position}` },
                { icon: Clock, label: lang === 'bn' ? 'আনুমানিক অপেক্ষা' : 'Estimated Wait', value: result.status === 'completed' ? '—' : `${result.estimatedWait} ${lang === 'bn' ? 'মিনিট' : 'min'}` },
              ].map(({ icon: Icon, label, value }) => (
                <div key={label} className="flex items-center gap-4 p-3 bg-gray-50 rounded-xl">
                  <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center">
                    <Icon className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-xs text-gray-500">{label}</p>
                    <p className="font-semibold text-navy">{value}</p>
                  </div>
                </div>
              ))}
              <p className="text-sm text-gray-500 text-center">
                📅 {formatDate(result.date, lang)}
              </p>
            </div>

            <div className="px-6 py-3 bg-gray-50 border-t border-gray-100 flex items-center justify-center gap-2 text-xs text-gray-400">
              <RefreshCw className="w-3 h-3" />
              {lang === 'bn' ? 'স্বয়ংক্রিয় রিফ্রেশ (৩০ সেকেন্ড)' : 'Auto-refresh every 30 seconds'}
              {' · '}
              {lastRefresh.toLocaleTimeString()}
            </div>
          </div>
        )}

        {!result && (
          <div className="grid gap-3 mt-4">
            <p className="text-sm text-gray-400 text-center mb-2">
              {lang === 'bn' ? 'সক্রিয় সিরিয়াল (ডেমো)' : 'Active Serials (Demo)'}
            </p>
            {mockSerials.map((s) => {
              const doc = getDoctorById(s.doctorId);
              const st = STATUS_CONFIG[s.status];
              return (
                <button
                  key={s.serialNumber}
                  onClick={() => { setQuery(s.serialNumber); }}
                  className="text-left p-4 bg-white rounded-xl border border-gray-100 hover:border-primary/50 transition-colors"
                >
                  <div className="flex justify-between items-center">
                    <span className="font-bold text-primary">{s.serialNumber}</span>
                    <span className="text-sm">{st.emoji} {lang === 'bn' ? st.labelBn : st.labelEn}</span>
                  </div>
                  <p className="text-sm text-gray-500">{lang === 'bn' ? doc?.nameBn : doc?.nameEn}</p>
                </button>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
