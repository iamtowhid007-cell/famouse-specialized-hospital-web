import { useState, useEffect, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Check, Calendar, Clock, User, ChevronRight, ChevronLeft, CalendarPlus } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { useToast } from '../context/ToastContext';
import { doctors, specialtyFilters } from '../data/doctors';
import { createAppointment, HOSPITAL } from '../data/mockData';
import {
  generateTimeSlots,
  getAvailableDates,
  getScheduleForDate,
  formatDate,
  validatePhone,
  validateRequired,
  generateCalendarLink,
} from '../utils/helpers';

export default function Appointment() {
  const { lang } = useLanguage();
  const { addToast } = useToast();
  const [searchParams] = useSearchParams();
  const [step, setStep] = useState(0);
  const [specialtyFilter, setSpecialtyFilter] = useState('all');
  const [form, setForm] = useState({
    doctorId: searchParams.get('doctor') || '',
    date: '',
    time: '',
    name: '',
    phone: '',
    age: '',
    gender: '',
    problem: '',
  });
  const [errors, setErrors] = useState({});
  const [confirmation, setConfirmation] = useState(null);

  useEffect(() => {
    const docId = searchParams.get('doctor');
    if (docId && doctors.find((d) => d.id === docId)) {
      setForm((f) => ({ ...f, doctorId: docId }));
    }
  }, [searchParams]);

  const selectedDoctor = doctors.find((d) => d.id === form.doctorId);
  const filteredDoctors = useMemo(
    () => doctors.filter((d) => specialtyFilter === 'all' || d.specialtyKey === specialtyFilter),
    [specialtyFilter]
  );
  const availableDates = selectedDoctor ? getAvailableDates(selectedDoctor.schedule) : [];
  const scheduleForDate = selectedDoctor && form.date ? getScheduleForDate(selectedDoctor.schedule, form.date) : null;
  const timeSlots = scheduleForDate ? generateTimeSlots(scheduleForDate.start, scheduleForDate.end) : [];

  const validateStep = () => {
    const e = {};
    if (step === 0 && !form.doctorId) e.doctorId = lang === 'bn' ? 'ডাক্তার নির্বাচন করুন' : 'Select a doctor';
    if (step === 1) {
      if (!form.date) e.date = lang === 'bn' ? 'তারিখ নির্বাচন করুন' : 'Select a date';
      if (!form.time) e.time = lang === 'bn' ? 'সময় নির্বাচন করুন' : 'Select a time slot';
    }
    if (step === 2) {
      if (!validateRequired(form.name)) e.name = lang === 'bn' ? 'নাম প্রয়োজন' : 'Name required';
      if (!validatePhone(form.phone)) e.phone = lang === 'bn' ? 'সঠিক ফোন নম্বর' : 'Valid phone required';
      if (!form.age || form.age < 1) e.age = lang === 'bn' ? 'বয়স প্রয়োজন' : 'Age required';
      if (!form.gender) e.gender = lang === 'bn' ? 'লিঙ্গ নির্বাচন করুন' : 'Select gender';
    }
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const next = () => {
    if (!validateStep()) return;
    if (step === 2) {
      const result = createAppointment(form);
      setConfirmation(result);
      addToast(
        lang === 'bn' ? 'অ্যাপয়েন্টমেন্ট সফলভাবে বুক হয়েছে!' : 'Appointment booked successfully!',
        'success'
      );
    }
    setStep((s) => Math.min(s + 1, 3));
  };

  const back = () => setStep((s) => Math.max(s - 1, 0));

  const stepLabels = [
    { icon: User, label: lang === 'bn' ? 'ডাক্তার' : 'Doctor' },
    { icon: Calendar, label: lang === 'bn' ? 'তারিখ ও সময়' : 'Date & Time' },
    { icon: User, label: lang === 'bn' ? 'রোগীর তথ্য' : 'Patient Info' },
  ];

  if (confirmation && step === 3) {
    const doctor = confirmation.doctor;
    const calLink = generateCalendarLink({
      title: `Appointment - ${lang === 'bn' ? doctor.nameBn : doctor.nameEn}`,
      date: form.date,
      time: form.time,
      location: HOSPITAL.addressEn,
    });

    return (
      <div className="py-12 md:py-16">
        <div className="max-w-lg mx-auto px-4">
          <div className="bg-white rounded-3xl shadow-xl p-8 text-center animate-fade-in-up border border-gray-100">
            <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <Check className="w-10 h-10 text-green-600" />
            </div>
            <h2 className="text-2xl font-bold text-navy mb-2">
              {lang === 'bn' ? 'অ্যাপয়েন্টমেন্ট নিশ্চিত!' : 'Appointment Confirmed!'}
            </h2>
            <p className="text-gray-500 mb-6">
              {lang === 'bn' ? 'আপনার সিরিয়াল নম্বর' : 'Your Serial Number'}
            </p>
            <div className="bg-primary/10 rounded-2xl py-4 px-6 mb-6">
              <p className="text-3xl font-extrabold text-primary">{confirmation.serial}</p>
            </div>
            <div className="text-left space-y-2 text-sm text-gray-600 mb-6 bg-gray-50 rounded-xl p-4">
              <p><strong>{lang === 'bn' ? 'ডাক্তার' : 'Doctor'}:</strong> {lang === 'bn' ? doctor.nameBn : doctor.nameEn}</p>
              <p><strong>{lang === 'bn' ? 'তারিখ' : 'Date'}:</strong> {formatDate(form.date, lang)}</p>
              <p><strong>{lang === 'bn' ? 'সময়' : 'Time'}:</strong> {form.time}</p>
              <p><strong>{lang === 'bn' ? 'রোগী' : 'Patient'}:</strong> {form.name}</p>
            </div>
            <a
              href={calLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-navy text-white px-6 py-3 rounded-xl font-semibold mb-4 hover:bg-navy-light transition-colors"
            >
              <CalendarPlus className="w-5 h-5" />
              {lang === 'bn' ? 'ক্যালেন্ডারে যোগ করুন' : 'Add to Calendar'}
            </a>
            <p className="text-xs text-gray-400">
              📱 {lang === 'bn' ? 'SMS নিশ্চিতকরণ শীঘ্রই পাঠানো হবে' : 'SMS confirmation will be sent shortly'}
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="py-12 md:py-16">
      <div className="max-w-2xl mx-auto px-4">
        <div className="text-center mb-10">
          <h1 className="text-3xl md:text-4xl font-bold text-navy mb-3">
            {lang === 'bn' ? 'অ্যাপয়েন্টমেন্ট বুক করুন' : 'Book Appointment'}
          </h1>
          <p className="text-gray-500">
            {lang === 'bn' ? '৩টি সহজ ধাপে বুক করুন' : 'Book in 3 easy steps'}
          </p>
        </div>

        {/* Progress bar */}
        <div className="mb-10">
          <div className="flex justify-between relative">
            <div className="absolute top-5 left-0 right-0 h-1 bg-gray-200 rounded">
              <div
                className="h-full bg-primary rounded transition-all duration-500"
                style={{ width: `${(step / 2) * 100}%` }}
              />
            </div>
            {stepLabels.map((s, i) => {
              const Icon = s.icon;
              const active = i <= step;
              return (
                <div key={i} className="flex flex-col items-center relative z-10">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 ${
                    active ? 'bg-primary text-white shadow-lg scale-110' : 'bg-gray-200 text-gray-400'
                  }`}>
                    {i < step ? <Check className="w-5 h-5" /> : <Icon className="w-5 h-5" />}
                  </div>
                  <span className={`text-xs mt-2 font-medium ${active ? 'text-primary' : 'text-gray-400'}`}>
                    {s.label}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-lg p-6 md:p-8 border border-gray-100 animate-fade-in">
          {/* Step 1: Doctor */}
          {step === 0 && (
            <div>
              <h2 className="text-lg font-bold text-navy mb-4">
                {lang === 'bn' ? 'ডাক্তার নির্বাচন করুন' : 'Select Doctor'}
              </h2>
              <div className="flex flex-wrap gap-2 mb-4">
                {specialtyFilters.map((f) => (
                  <button
                    key={f.key}
                    onClick={() => setSpecialtyFilter(f.key)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all ${
                      specialtyFilter === f.key ? 'bg-primary text-white' : 'bg-gray-100 text-navy'
                    }`}
                  >
                    {lang === 'bn' ? f.labelBn : f.labelEn}
                  </button>
                ))}
              </div>
              <div className="space-y-3">
                {filteredDoctors.map((d) => (
                  <button
                    key={d.id}
                    onClick={() => setForm({ ...form, doctorId: d.id, date: '', time: '' })}
                    className={`w-full text-left p-4 rounded-xl border-2 transition-all ${
                      form.doctorId === d.id ? 'border-primary bg-orange-50' : 'border-gray-100 hover:border-primary/50'
                    }`}
                  >
                    <p className="font-bold text-navy">{lang === 'bn' ? d.nameBn : d.nameEn}</p>
                    <p className="text-sm text-primary">{lang === 'bn' ? d.specialtyBn : d.specialtyEn}</p>
                  </button>
                ))}
              </div>
              {errors.doctorId && <p className="text-red-500 text-sm mt-2">{errors.doctorId}</p>}
            </div>
          )}

          {/* Step 2: Date & Time */}
          {step === 1 && selectedDoctor && (
            <div>
              <h2 className="text-lg font-bold text-navy mb-4">
                {lang === 'bn' ? 'তারিখ ও সময় নির্বাচন' : 'Select Date & Time'}
              </h2>
              <p className="text-sm text-gray-500 mb-4">
                {lang === 'bn' ? selectedDoctor.nameBn : selectedDoctor.nameEn}
              </p>
              <div className="mb-6">
                <label className="block text-sm font-medium text-navy mb-2">
                  <Calendar className="w-4 h-4 inline mr-1" />
                  {lang === 'bn' ? 'উপলব্ধ তারিখ' : 'Available Dates'}
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  {availableDates.slice(0, 12).map((date) => (
                    <button
                      key={date}
                      onClick={() => setForm({ ...form, date, time: '' })}
                      className={`p-3 rounded-xl text-sm font-medium border-2 transition-all ${
                        form.date === date ? 'border-primary bg-orange-50 text-primary' : 'border-gray-100 hover:border-primary/50'
                      }`}
                    >
                      {new Date(date + 'T00:00:00').toLocaleDateString(lang === 'bn' ? 'bn-BD' : 'en-US', {
                        weekday: 'short', month: 'short', day: 'numeric',
                      })}
                    </button>
                  ))}
                </div>
                {errors.date && <p className="text-red-500 text-sm mt-2">{errors.date}</p>}
              </div>
              {form.date && (
                <div>
                  <label className="block text-sm font-medium text-navy mb-2">
                    <Clock className="w-4 h-4 inline mr-1" />
                    {lang === 'bn' ? 'সময় স্লট' : 'Time Slots'}
                  </label>
                  <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
                    {timeSlots.map((slot) => (
                      <button
                        key={slot.value}
                        onClick={() => setForm({ ...form, time: slot.value })}
                        className={`p-2.5 rounded-xl text-sm font-medium border-2 transition-all ${
                          form.time === slot.value ? 'border-primary bg-primary text-white' : 'border-gray-100 hover:border-primary/50'
                        }`}
                      >
                        {slot.label}
                      </button>
                    ))}
                  </div>
                  {errors.time && <p className="text-red-500 text-sm mt-2">{errors.time}</p>}
                </div>
              )}
            </div>
          )}

          {/* Step 3: Patient Info */}
          {step === 2 && (
            <div>
              <h2 className="text-lg font-bold text-navy mb-4">
                {lang === 'bn' ? 'রোগীর তথ্য' : 'Patient Information'}
              </h2>
              {[
                { key: 'name', label: lang === 'bn' ? 'নাম' : 'Full Name', type: 'text' },
                { key: 'phone', label: lang === 'bn' ? 'ফোন নম্বর' : 'Phone Number', type: 'tel' },
                { key: 'age', label: lang === 'bn' ? 'বয়স' : 'Age', type: 'number' },
              ].map(({ key, label, type }) => (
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
              <div className="mb-4">
                <label className="block text-sm font-medium text-navy mb-1">
                  {lang === 'bn' ? 'লিঙ্গ' : 'Gender'}
                </label>
                <div className="flex gap-3">
                  {[
                    { val: 'male', label: lang === 'bn' ? 'পুরুষ' : 'Male' },
                    { val: 'female', label: lang === 'bn' ? 'মহিলা' : 'Female' },
                  ].map(({ val, label }) => (
                    <button
                      key={val}
                      type="button"
                      onClick={() => setForm({ ...form, gender: val })}
                      className={`flex-1 py-3 rounded-xl font-medium border-2 transition-all ${
                        form.gender === val ? 'border-primary bg-orange-50 text-primary' : 'border-gray-100'
                      }`}
                    >
                      {label}
                    </button>
                  ))}
                </div>
                {errors.gender && <p className="text-red-500 text-xs mt-1">{errors.gender}</p>}
              </div>
              <div className="mb-4">
                <label className="block text-sm font-medium text-navy mb-1">
                  {lang === 'bn' ? 'সমস্যার বিবরণ' : 'Problem Description'}
                </label>
                <textarea
                  value={form.problem}
                  onChange={(e) => setForm({ ...form, problem: e.target.value })}
                  rows={3}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none resize-none"
                  placeholder={lang === 'bn' ? 'আপনার সমস্যা সংক্ষেপে লিখুন...' : 'Briefly describe your problem...'}
                />
              </div>
            </div>
          )}

          {/* Navigation */}
          <div className="flex justify-between mt-8 pt-6 border-t border-gray-100">
            {step > 0 ? (
              <button onClick={back} className="flex items-center gap-1 text-navy font-medium hover:text-primary transition-colors">
                <ChevronLeft className="w-5 h-5" />
                {lang === 'bn' ? 'পেছনে' : 'Back'}
              </button>
            ) : <div />}
            <button
              onClick={next}
              className="flex items-center gap-1 bg-primary hover:bg-primary-dark text-white font-bold px-6 py-3 rounded-xl transition-colors"
            >
              {step === 2 ? (lang === 'bn' ? 'নিশ্চিত করুন' : 'Confirm') : (lang === 'bn' ? 'পরবর্তী' : 'Next')}
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
