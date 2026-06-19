import { Siren } from 'lucide-react';
import { useLanguage } from '../../context/LanguageContext';

export default function EmergencyBadge({ size = 'md' }) {
  const { lang } = useLanguage();
  const sizes = {
    sm: 'text-xs px-3 py-1.5 gap-1.5',
    md: 'text-sm px-4 py-2 gap-2',
    lg: 'text-base px-5 py-2.5 gap-2.5',
  };

  return (
    <div
      className={`inline-flex items-center bg-red-600 text-white font-bold rounded-full shadow-lg animate-pulse-ring ${sizes[size]}`}
    >
      <span className="relative flex h-2.5 w-2.5">
        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75" />
        <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-white" />
      </span>
      <Siren className="w-4 h-4" />
      <span>{lang === 'bn' ? '২৪/৭ জরুরি সেবা' : '24/7 Emergency'}</span>
    </div>
  );
}
