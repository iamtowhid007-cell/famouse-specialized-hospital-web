import { useState, useMemo } from 'react';
import { Search } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { doctors, specialtyFilters } from '../data/doctors';
import DoctorCard from '../components/doctors/DoctorCard';

export default function Doctors() {
  const { lang } = useLanguage();
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState('all');

  const filtered = useMemo(() => {
    return doctors.filter((d) => {
      const matchFilter = filter === 'all' || d.specialtyKey === filter;
      const q = search.toLowerCase();
      const matchSearch =
        !q ||
        d.nameEn.toLowerCase().includes(q) ||
        d.nameBn.includes(q) ||
        d.specialtyEn.toLowerCase().includes(q) ||
        d.specialtyBn.includes(q);
      return matchFilter && matchSearch;
    });
  }, [search, filter]);

  return (
    <div className="py-12 md:py-16">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-10">
          <h1 className="text-3xl md:text-4xl font-bold text-navy mb-3">
            {lang === 'bn' ? 'আমাদের ডাক্তারবৃন্দ' : 'Our Doctors'}
          </h1>
          <p className="text-gray-500 max-w-xl mx-auto">
            {lang === 'bn'
              ? 'অভিজ্ঞ বিশেষজ্ঞ চিকিৎসক — অনুসন্ধান ও ফিল্টার করুন'
              : 'Experienced specialists — search and filter by specialty'}
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-4 mb-8">
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={lang === 'bn' ? 'ডাক্তার খুঁজুন...' : 'Search doctors...'}
              className="w-full pl-12 pr-4 py-3 rounded-xl border border-gray-200 focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none transition-all"
            />
          </div>
          <div className="flex flex-wrap gap-2">
            {specialtyFilters.map((f) => (
              <button
                key={f.key}
                onClick={() => setFilter(f.key)}
                className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                  filter === f.key
                    ? 'bg-primary text-white shadow-md'
                    : 'bg-white text-navy border border-gray-200 hover:border-primary'
                }`}
              >
                {lang === 'bn' ? f.labelBn : f.labelEn}
              </button>
            ))}
          </div>
        </div>

        {filtered.length === 0 ? (
          <div className="text-center py-16 text-gray-400">
            {lang === 'bn' ? 'কোনো ডাক্তার পাওয়া যায়নি' : 'No doctors found'}
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((doctor) => (
              <DoctorCard key={doctor.id} doctor={doctor} lang={lang} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
