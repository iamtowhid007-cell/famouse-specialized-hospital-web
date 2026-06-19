import { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { useLanguage } from '../context/LanguageContext';
import { services } from '../data/services';

export default function Services() {
  const { lang } = useLanguage();
  const [expanded, setExpanded] = useState(null);

  return (
    <div className="py-12 md:py-16">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-12">
          <h1 className="text-3xl md:text-4xl font-bold text-navy mb-3">
            {lang === 'bn' ? 'আমাদের সেবাসমূহ' : 'Our Services'}
          </h1>
          <p className="text-gray-500 max-w-xl mx-auto">
            {lang === 'bn'
              ? 'আধুনিক ও বিশেষায়িত চিকিৎসা সুবিধা'
              : 'Modern and specialized medical facilities'}
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service) => {
            const Icon = service.icon;
            const isOpen = expanded === service.id;
            return (
              <div key={service.id} className="flip-card h-64">
                <div className="flip-card-inner relative w-full h-full">
                  <div className="flip-card-front absolute inset-0 bg-white rounded-2xl shadow-md border border-gray-100 p-6 flex flex-col items-center justify-center text-center">
                    <div className="w-16 h-16 bg-primary/10 rounded-2xl flex items-center justify-center mb-4">
                      <Icon className="w-8 h-8 text-primary" />
                    </div>
                    <h3 className="font-bold text-navy text-lg">
                      {lang === 'bn' ? service.titleBn : service.titleEn}
                    </h3>
                    <p className="text-sm text-gray-500 mt-1">
                      {lang === 'bn' ? service.subtitleBn : service.subtitleEn}
                    </p>
                    <p className="text-xs text-primary mt-3 font-medium">
                      {lang === 'bn' ? 'আরও জানুন ↻' : 'Learn More ↻'}
                    </p>
                  </div>
                  <div
                    className="flip-card-back absolute inset-0 bg-navy rounded-2xl shadow-md p-6 flex flex-col text-white cursor-pointer"
                    onClick={() => setExpanded(isOpen ? null : service.id)}
                  >
                    <h3 className="font-bold text-primary text-lg mb-2">
                      {lang === 'bn' ? service.titleBn : service.titleEn}
                    </h3>
                    <p className="text-sm text-gray-300 flex-1 leading-relaxed">
                      {lang === 'bn' ? service.descriptionBn : service.descriptionEn}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-12 space-y-4">
          {services.map((service) => {
            const Icon = service.icon;
            const isOpen = expanded === service.id;
            return (
              <div key={`detail-${service.id}`} className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
                <button
                  onClick={() => setExpanded(isOpen ? null : service.id)}
                  className="w-full flex items-center gap-4 p-5 text-left hover:bg-gray-50 transition-colors"
                >
                  <div className="w-12 h-12 bg-primary/10 rounded-xl flex items-center justify-center shrink-0">
                    <Icon className="w-6 h-6 text-primary" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-bold text-navy">
                      {lang === 'bn' ? service.titleBn : service.titleEn} — {lang === 'bn' ? service.subtitleBn : service.subtitleEn}
                    </h3>
                    <p className="text-sm text-gray-500 mt-0.5">
                      {lang === 'bn' ? service.descriptionBn : service.descriptionEn}
                    </p>
                  </div>
                  {isOpen ? <ChevronUp className="w-5 h-5 text-primary" /> : <ChevronDown className="w-5 h-5 text-gray-400" />}
                </button>
                {isOpen && (
                  <div className="px-5 pb-5 pl-[4.5rem] animate-fade-in">
                    <p className="text-gray-600 text-sm leading-relaxed">
                      {lang === 'bn' ? service.detailsBn : service.detailsEn}
                    </p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
