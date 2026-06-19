import { useState } from 'react';
import { Phone, Mail, MapPin, Send } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useToast } from '../context/ToastContext';
import { HOSPITAL } from '../data/mockData';
import { validatePhone, validateRequired } from '../utils/helpers';

export default function Contact() {
  const { lang } = useLanguage();
  const { addToast } = useToast();
  const [form, setForm] = useState({ name: '', phone: '', email: '', message: '' });
  const [errors, setErrors] = useState({});

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = {};
    if (!validateRequired(form.name)) newErrors.name = lang === 'bn' ? 'নাম প্রয়োজন' : 'Name is required';
    if (!validatePhone(form.phone)) newErrors.phone = lang === 'bn' ? 'সঠিক ফোন নম্বর দিন' : 'Valid phone required';
    if (!validateRequired(form.message)) newErrors.message = lang === 'bn' ? 'বার্তা প্রয়োজন' : 'Message is required';
    setErrors(newErrors);
    if (Object.keys(newErrors).length > 0) return;

    addToast(
      lang === 'bn' ? 'আপনার বার্তা সফলভাবে পাঠানো হয়েছে!' : 'Your message has been sent successfully!',
      'success'
    );
    setForm({ name: '', phone: '', email: '', message: '' });
  };

  return (
    <div className="py-12 md:py-16">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-12">
          <h1 className="text-3xl md:text-4xl font-bold text-navy mb-3">
            {lang === 'bn' ? 'যোগাযোগ করুন' : 'Contact Us'}
          </h1>
          <p className="text-gray-500">
            {lang === 'bn' ? 'আমরা আপনার সেবায় প্রস্তুত' : 'We are here to help you'}
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-10">
          <div>
            <div className="space-y-6 mb-8">
              {[
                { icon: MapPin, label: lang === 'bn' ? 'ঠিকানা' : 'Address', value: lang === 'bn' ? HOSPITAL.addressBn : HOSPITAL.addressEn },
                { icon: Phone, label: 'Hotline', value: HOSPITAL.hotline, href: `tel:${HOSPITAL.hotline}` },
                { icon: Phone, label: lang === 'bn' ? 'সিরিয়াল' : 'Serial', value: HOSPITAL.serial, href: `tel:${HOSPITAL.serial}` },
                { icon: Mail, label: 'Email', value: HOSPITAL.email, href: `mailto:${HOSPITAL.email}` },
              ].map(({ icon: Icon, label, value, href }) => (
                <div key={label} className="flex items-start gap-4 p-4 bg-white rounded-xl shadow-sm">
                  <div className="w-10 h-10 bg-primary/10 rounded-lg flex items-center justify-center shrink-0">
                    <Icon className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-navy">{label}</p>
                    {href ? (
                      <a href={href} className="text-gray-600 hover:text-primary transition-colors">{value}</a>
                    ) : (
                      <p className="text-gray-600">{value}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>
            <div className="rounded-2xl overflow-hidden shadow-lg h-64 lg:h-80 border border-gray-100">
              <iframe
                title="Hospital Map"
                src={HOSPITAL.mapEmbed}
                width="100%"
                height="100%"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
              />
            </div>
          </div>

          <form onSubmit={handleSubmit} className="bg-white rounded-2xl shadow-lg p-6 md:p-8 border border-gray-100">
            <h2 className="text-xl font-bold text-navy mb-6">
              {lang === 'bn' ? 'বার্তা পাঠান' : 'Send a Message'}
            </h2>
            {[
              { key: 'name', label: lang === 'bn' ? 'নাম' : 'Name', type: 'text' },
              { key: 'phone', label: lang === 'bn' ? 'ফোন নম্বর' : 'Phone Number', type: 'tel' },
              { key: 'email', label: 'Email', type: 'email', optional: true },
            ].map(({ key, label, type, optional }) => (
              <div key={key} className="mb-4">
                <label className="block text-sm font-medium text-navy mb-1">{label}</label>
                <input
                  type={type}
                  value={form[key]}
                  onChange={(e) => setForm({ ...form, [key]: e.target.value })}
                  className={`w-full px-4 py-3 rounded-xl border ${errors[key] ? 'border-red-400' : 'border-gray-200'} focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none`}
                />
                {errors[key] && <p className="text-red-500 text-xs mt-1">{errors[key]}</p>}
              </div>
            ))}
            <div className="mb-6">
              <label className="block text-sm font-medium text-navy mb-1">
                {lang === 'bn' ? 'বার্তা' : 'Message'}
              </label>
              <textarea
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                rows={4}
                className={`w-full px-4 py-3 rounded-xl border ${errors.message ? 'border-red-400' : 'border-gray-200'} focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none resize-none`}
              />
              {errors.message && <p className="text-red-500 text-xs mt-1">{errors.message}</p>}
            </div>
            <button
              type="submit"
              className="w-full flex items-center justify-center gap-2 bg-primary hover:bg-primary-dark text-white font-bold py-3.5 rounded-xl transition-colors"
            >
              <Send className="w-5 h-5" />
              {lang === 'bn' ? 'পাঠান' : 'Send Message'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
