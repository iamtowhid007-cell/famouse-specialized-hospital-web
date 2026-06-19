import { useState } from 'react';
import { Search, FileText, Download, Lock, Unlock, Loader2 } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useToast } from '../context/ToastContext';
import { findReports } from '../data/mockData';
import { validatePhone, validateRequired } from '../utils/helpers';

export default function Reports() {
  const { lang } = useLanguage();
  const { addToast } = useToast();
  const [form, setForm] = useState({ name: '', phone: '', visitDate: '' });
  const [errors, setErrors] = useState({});
  const [record, setRecord] = useState(null);
  const [verified, setVerified] = useState(false);
  const [pin, setPin] = useState('');
  const [pinError, setPinError] = useState('');
  const [unlockAnim, setUnlockAnim] = useState(false);
  const [downloading, setDownloading] = useState(null);

  const handleSearch = (e) => {
    e.preventDefault();
    const e2 = {};
    if (!validateRequired(form.name)) e2.name = lang === 'bn' ? 'নাম প্রয়োজন' : 'Name required';
    if (!validatePhone(form.phone)) e2.phone = lang === 'bn' ? 'সঠিক ফোন নম্বর' : 'Valid phone required';
    if (!form.visitDate) e2.visitDate = lang === 'bn' ? 'তারিখ প্রয়োজন' : 'Date required';
    setErrors(e2);
    if (Object.keys(e2).length > 0) return;

    const found = findReports(form.name, form.phone, form.visitDate);
    if (!found) {
      addToast(lang === 'bn' ? 'কোনো রিপোর্ট পাওয়া যায়নি' : 'No reports found', 'error');
      setRecord(null);
      setVerified(false);
      return;
    }
    setRecord(found);
    setVerified(false);
    setPin('');
    addToast(lang === 'bn' ? 'রিপোর্ট পাওয়া গেছে — PIN যাচাই করুন' : 'Reports found — verify PIN', 'info');
  };

  const handleVerify = () => {
    if (pin !== record.pin) {
      setPinError(lang === 'bn' ? 'ভুল PIN' : 'Incorrect PIN');
      return;
    }
    setPinError('');
    setUnlockAnim(true);
    setTimeout(() => {
      setVerified(true);
      setUnlockAnim(false);
      addToast(lang === 'bn' ? 'যাচাই সফল!' : 'Verification successful!', 'success');
    }, 600);
  };

  const handleDownload = (reportId) => {
    setDownloading(reportId);
    setTimeout(() => {
      setDownloading(null);
      addToast(lang === 'bn' ? 'রিপোর্ট ডাউনলোড শুরু হয়েছে' : 'Report download started', 'success');
    }, 1500);
  };

  return (
    <div className="py-12 md:py-16">
      <div className="max-w-2xl mx-auto px-4">
        <div className="text-center mb-10">
          <h1 className="text-3xl md:text-4xl font-bold text-navy mb-3">
            {lang === 'bn' ? 'রিপোর্ট ডাউনলোড' : 'Download Reports'}
          </h1>
          <p className="text-gray-500">
            {lang === 'bn' ? 'আপনার পরীক্ষার রিপোর্ট দেখুন ও ডাউনলোড করুন' : 'View and download your test reports'}
          </p>
        </div>

        <form onSubmit={handleSearch} className="bg-white rounded-2xl shadow-lg p-6 md:p-8 border border-gray-100 mb-8">
          {[
            { key: 'name', label: lang === 'bn' ? 'রোগীর নাম' : 'Patient Name', type: 'text', placeholder: lang === 'bn' ? 'আব্দুল করিম' : 'Abdul Karim' },
            { key: 'phone', label: lang === 'bn' ? 'ফোন নম্বর' : 'Phone Number', type: 'tel', placeholder: '01712345678' },
            { key: 'visitDate', label: lang === 'bn' ? 'পরিদর্শনের তারিখ' : 'Date of Visit', type: 'date' },
          ].map(({ key, label, type, placeholder }) => (
            <div key={key} className="mb-4">
              <label className="block text-sm font-medium text-navy mb-1">{label}</label>
              <input
                type={type}
                value={form[key]}
                onChange={(e) => setForm({ ...form, [key]: e.target.value })}
                placeholder={placeholder}
                className={`w-full px-4 py-3 rounded-xl border ${errors[key] ? 'border-red-400' : 'border-gray-200'} focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none`}
              />
              {errors[key] && <p className="text-red-500 text-xs mt-1">{errors[key]}</p>}
            </div>
          ))}
          <button type="submit" className="w-full flex items-center justify-center gap-2 bg-primary hover:bg-primary-dark text-white font-bold py-3.5 rounded-xl transition-colors">
            <Search className="w-5 h-5" />
            {lang === 'bn' ? 'রিপোর্ট খুঁজুন' : 'Search Reports'}
          </button>
          <p className="text-xs text-gray-400 mt-3 text-center">
            {lang === 'bn' ? 'ডেমো: আব্দুল করিম, 01712345678, 2026-06-15, PIN: 1234' : 'Demo: Abdul Karim, 01712345678, 2026-06-15, PIN: 1234'}
          </p>
        </form>

        {record && !verified && (
          <div className="bg-white rounded-2xl shadow-lg p-6 md:p-8 border border-gray-100 mb-8 animate-fade-in">
            <div className="text-center mb-6">
              <div className={`inline-flex items-center justify-center w-16 h-16 bg-navy/10 rounded-full mb-4 ${unlockAnim ? 'animate-unlock' : ''}`}>
                <Lock className="w-8 h-8 text-navy" />
              </div>
              <h3 className="text-lg font-bold text-navy">
                {lang === 'bn' ? 'নিরাপত্তা PIN যাচাই' : 'Secure PIN Verification'}
              </h3>
              <p className="text-sm text-gray-500 mt-1">
                {lang === 'bn' ? 'SMS-এ পাঠানো PIN দিন' : 'Enter the PIN sent via SMS'}
              </p>
            </div>
            <div className="flex gap-3 max-w-xs mx-auto">
              <input
                type="password"
                maxLength={4}
                value={pin}
                onChange={(e) => setPin(e.target.value)}
                placeholder="****"
                className="flex-1 px-4 py-3 rounded-xl border border-gray-200 text-center text-2xl tracking-widest focus:border-primary outline-none"
              />
              <button
                onClick={handleVerify}
                className="bg-navy hover:bg-navy-light text-white font-bold px-6 rounded-xl transition-colors"
              >
                {lang === 'bn' ? 'যাচাই' : 'Verify'}
              </button>
            </div>
            {pinError && <p className="text-red-500 text-sm text-center mt-2">{pinError}</p>}
          </div>
        )}

        {record && verified && (
          <div className="space-y-4 animate-fade-in-up">
            <div className="flex items-center gap-2 text-green-600 font-semibold mb-2">
              <Unlock className="w-5 h-5" />
              {lang === 'bn' ? 'রিপোর্ট আনলক হয়েছে' : 'Reports Unlocked'}
            </div>
            {record.reports.map((report) => (
              <div
                key={report.id}
                className="bg-white rounded-2xl shadow-md border border-gray-100 p-5 flex items-center gap-4"
              >
                <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center shrink-0">
                  <FileText className="w-6 h-6 text-primary" />
                </div>
                <div className="flex-1">
                  <h3 className="font-bold text-navy">{lang === 'bn' ? report.nameBn : report.nameEn}</h3>
                  <span className={`inline-block text-xs font-semibold px-2 py-0.5 rounded-full mt-1 ${
                    report.status === 'ready'
                      ? 'bg-green-100 text-green-700'
                      : 'bg-yellow-100 text-yellow-700'
                  }`}>
                    {report.status === 'ready'
                      ? (lang === 'bn' ? 'প্রস্তুত' : 'Ready')
                      : (lang === 'bn' ? 'প্রক্রিয়াধীন' : 'Processing')}
                  </span>
                </div>
                {report.status === 'ready' ? (
                  <button
                    onClick={() => handleDownload(report.id)}
                    disabled={downloading === report.id}
                    className="flex items-center gap-2 bg-primary hover:bg-primary-dark text-white px-4 py-2.5 rounded-xl font-semibold text-sm transition-colors disabled:opacity-60"
                  >
                    {downloading === report.id ? (
                      <Loader2 className="w-4 h-4 animate-spin" />
                    ) : (
                      <Download className="w-4 h-4" />
                    )}
                    PDF
                  </button>
                ) : (
                  <span className="text-xs text-gray-400">{lang === 'bn' ? 'শীঘ্রই' : 'Soon'}</span>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
