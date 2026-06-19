import { MessageCircle } from 'lucide-react';
import { HOSPITAL } from '../../data/mockData';

export default function WhatsAppButton() {
  return (
    <a
      href={`https://wa.me/${HOSPITAL.whatsapp}`}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 w-14 h-14 bg-green-500 hover:bg-green-600 text-white rounded-full shadow-2xl flex items-center justify-center transition-all hover:scale-110 group"
      aria-label="WhatsApp"
    >
      <MessageCircle className="w-7 h-7" />
      <span className="absolute right-full mr-3 bg-navy text-white text-xs px-3 py-1.5 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
        WhatsApp: {HOSPITAL.hotline}
      </span>
    </a>
  );
}
