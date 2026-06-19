export const doctors = [
  {
    id: 'dr-nesar',
    nameBn: 'ডাঃ নেসার আহমেদ',
    nameEn: 'Dr. Nesar Ahmed',
    specialtyBn: 'ডায়াবেটিস, হৃদরোগ ও গ্যাস্ট্রোলিভার বিশেষজ্ঞ',
    specialtyEn: 'Diabetes, Cardiology & Gastro-Liver Specialist',
    specialtyKey: 'gastro-cardio',
    specialtyColor: '#2563EB',
    degreesBn: [
      'এমবিবিএস (সিএমসি)',
      'বিসিএস (স্বাস্থ্য)',
      'এমসিপিএস (মেডিসিন)',
      'এফসিপিএস (এফপি)',
      'এমআরসিপি (ইউ কে) - পেসেস',
      'পিজিটি (গ্যাস্ট্রোএন্টারোলজি)',
    ],
    degreesEn: [
      'MBBS (CMC)',
      'BCS (Health)',
      'MCPS (Medicine)',
      'FCPS (FP)',
      'MRCP (UK) - PACES',
      'PGDT (Gastroenterology)',
    ],
    visitingBn: 'প্রতি বৃহস্পতিবার, বিকাল ৩:৩০ থেকে রাত ৯টা',
    visitingEn: 'Every Thursday, 3:30 PM – 9:00 PM',
    schedule: [
      { day: 4, start: '15:30', end: '21:00' },
    ],
    image: '/doctors/dr-nesar.svg',
    featured: true,
  },
  {
    id: 'dr-majumdar',
    nameBn: 'অধ্যাপক মোঃ মাহাবুবুল ইসলাম মজুমদার',
    nameEn: 'Prof. Md. Mahabubul Islam Majumdar',
    specialtyBn: 'মেডিসিন বিশেষজ্ঞ',
    specialtyEn: 'Medicine Specialist',
    specialtyKey: 'medicine',
    specialtyColor: '#DC2626',
    degreesBn: [
      'এফসিপিএস (মেডিসিন)',
      'এফআরসিপি (গ্লাসগো) এমএসিপি',
      'অধ্যাপক ও সাবেক বিভাগীয় প্রধান, মেডিসিন বিভাগ, কুমিল্লা মেডিকেল কলেজ ও হাসপাতাল',
    ],
    degreesEn: [
      'FCPS (Medicine)',
      'FRCP (Glasgow), MACP',
      'Former Head, Medicine Dept, Comilla Medical College & Hospital',
    ],
    visitingBn: 'প্রতি মঙ্গলবার, দুপুর ২টা থেকে সন্ধ্যা ৬টা',
    visitingEn: 'Every Tuesday, 2:00 PM – 6:00 PM',
    schedule: [
      { day: 2, start: '14:00', end: '18:00' },
    ],
    image: '/doctors/dr-majumdar.svg',
    featured: true,
  },
  {
    id: 'dr-arpon',
    nameBn: 'ডা. মিল্টন শাহরিয়ার অর্পণ',
    nameEn: 'Dr. Milton Shahriyar Arpon',
    specialtyBn: 'মেডিসিন ও হৃদরোগ চিকিৎসক',
    specialtyEn: 'Medicine & Cardiology Physician',
    specialtyKey: 'cardiology',
    specialtyColor: '#059669',
    degreesBn: [
      'এমবিবিএস, এম.আর.সি.পি (ইউকে) পেসেস',
      'এমডি - কার্ডিওলজি (কোর্স)',
      'জাতীয় হৃদরোগ ইনস্টিটিউট হাসপাতাল, ঢাকা',
    ],
    degreesEn: [
      'MBBS, MRCP (UK) PACES',
      'MD - Cardiology (Course)',
      'National Heart Institute Hospital, Dhaka',
    ],
    visitingBn: 'বৃহস্পতিবার (বিকাল ৪টা – রাত ৮টা), শুক্রবার (সকাল ১০টা – সন্ধ্যা ৪টা)',
    visitingEn: 'Thursday 4–8 PM | Friday 10 AM–4 PM',
    schedule: [
      { day: 4, start: '16:00', end: '20:00' },
      { day: 5, start: '10:00', end: '16:00' },
    ],
    image: '/doctors/dr-arpon.svg',
    featured: true,
  },
];

export const specialtyFilters = [
  { key: 'all', labelBn: 'সকল', labelEn: 'All' },
  { key: 'medicine', labelBn: 'মেডিসিন', labelEn: 'Medicine' },
  { key: 'cardiology', labelBn: 'হৃদরোগ', labelEn: 'Cardiology' },
  { key: 'gastro-cardio', labelBn: 'গ্যাস্ট্রো-লিভার', labelEn: 'Gastro-Liver' },
];

export const DAY_NAMES = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

export function getDoctorById(id) {
  return doctors.find((d) => d.id === id);
}
