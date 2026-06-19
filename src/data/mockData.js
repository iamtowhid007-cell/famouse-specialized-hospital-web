import { doctors } from './doctors';

export const HOSPITAL = {
  nameBn: 'ফেমাস স্পেশালাইজড হাসপাতাল এন্ড ট্রমা সেন্টার',
  nameEn: 'Famous Specialized Hospital & Trauma Center',
  addressBn: '২৪৬, জিকু টাওয়ার, কুমিল্লা রোড, চাঁদপুর-৩৬০০',
  addressEn: '246, Zico Tower, Comilla Road, Chandpur-3600, Bangladesh',
  hotline: '01689-464646',
  serial: '01747-474719',
  website: 'www.famoushospitalbd.com',
  whatsapp: '8801689464646',
  email: 'info@famoushospitalbd.com',
  mapEmbed: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3654.0!2d91.0!3d23.22!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2sZico%20Tower%2C%20Chandpur!5e0!3m2!1sen!2sbd!4v1700000000000!5m2!1sen!2sbd',
};

export const mockSerials = [
  {
    serialNumber: 'SL-2026-0042',
    phone: '01712345678',
    patientName: 'আব্দুল করিম',
    doctorId: 'dr-nesar',
    date: '2026-06-19',
    position: 3,
    estimatedWait: 45,
    status: 'waiting',
  },
  {
    serialNumber: 'SL-2026-0038',
    phone: '01898765432',
    patientName: 'ফাতেমা বেগম',
    doctorId: 'dr-majumdar',
    date: '2026-06-19',
    position: 1,
    estimatedWait: 5,
    status: 'called',
  },
  {
    serialNumber: 'SL-2026-0035',
    phone: '01911223344',
    patientName: 'রহিম উদ্দিন',
    doctorId: 'dr-arpon',
    date: '2026-06-19',
    position: 0,
    estimatedWait: 0,
    status: 'completed',
  },
];

export const mockReports = [
  {
    id: 'rpt-001',
    patientName: 'আব্দুল করিম',
    phone: '01712345678',
    visitDate: '2026-06-15',
    pin: '1234',
    reports: [
      { id: 'blood', nameBn: 'রক্ত পরীক্ষা', nameEn: 'Blood Test', status: 'ready', type: 'pdf' },
      { id: 'xray', nameBn: 'এক্স-রে', nameEn: 'X-Ray', status: 'ready', type: 'pdf' },
      { id: 'ecg', nameBn: 'ইসিজি', nameEn: 'ECG', status: 'processing', type: 'pdf' },
      { id: 'usg', nameBn: 'আল্ট্রাসনোগ্রাফি', nameEn: 'USG', status: 'ready', type: 'pdf' },
    ],
  },
  {
    id: 'rpt-002',
    patientName: 'ফাতেমা বেগম',
    phone: '01898765432',
    visitDate: '2026-06-10',
    pin: '5678',
    reports: [
      { id: 'blood', nameBn: 'রক্ত পরীক্ষা', nameEn: 'Blood Test', status: 'ready', type: 'pdf' },
      { id: 'ecg', nameBn: 'ইসিজি', nameEn: 'ECG', status: 'ready', type: 'pdf' },
    ],
  },
];

let serialCounter = 43;

export function generateSerialNumber() {
  const num = String(serialCounter++).padStart(4, '0');
  return `SL-2026-${num}`;
}

export function createAppointment(data) {
  const serial = generateSerialNumber();
  const doctor = doctors.find((d) => d.id === data.doctorId);
  mockSerials.push({
    serialNumber: serial,
    phone: data.phone,
    patientName: data.name,
    doctorId: data.doctorId,
    date: data.date,
    position: mockSerials.filter((s) => s.doctorId === data.doctorId && s.date === data.date && s.status === 'waiting').length + 1,
    estimatedWait: 30,
    status: 'waiting',
  });
  return { serial, doctor };
}

export function findSerial(query) {
  const q = query.trim().toLowerCase();
  return mockSerials.find(
    (s) =>
      s.serialNumber.toLowerCase() === q ||
      s.phone.replace(/\D/g, '').includes(q.replace(/\D/g, ''))
  );
}

export function findReports(name, phone, visitDate) {
  return mockReports.find(
    (r) =>
      r.patientName.includes(name.trim()) &&
      r.phone.replace(/\D/g, '').includes(phone.replace(/\D/g, '')) &&
      r.visitDate === visitDate
  );
}
