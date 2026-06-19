import { Link } from 'react-router-dom';

export default function DoctorCard({ doctor, lang, showBook = true }) {
  const name = lang === 'bn' ? doctor.nameBn : doctor.nameEn;
  const specialty = lang === 'bn' ? doctor.specialtyBn : doctor.specialtyEn;
  const visiting = lang === 'bn' ? doctor.visitingBn : doctor.visitingEn;
  const degrees = lang === 'bn' ? doctor.degreesBn : doctor.degreesEn;

  return (
    <div className="gradient-border-hover group">
      <div className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 h-full flex flex-col">
        <div className="relative h-48 bg-gradient-to-br from-navy to-navy-light overflow-hidden">
          <img
            src={doctor.image}
            alt={name}
            className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
          />
          <span
            className="absolute top-3 left-3 px-3 py-1 rounded-full text-xs font-semibold text-white shadow-md"
            style={{ backgroundColor: doctor.specialtyColor }}
          >
            {specialty.split(',')[0].split('(')[0].trim().slice(0, 20)}
          </span>
        </div>
        <div className="p-5 flex flex-col flex-1">
          <h3 className="font-bold text-navy text-lg mb-1 leading-snug">{name}</h3>
          <p className="text-primary text-sm font-medium mb-3">{specialty}</p>
          <ul className="text-xs text-gray-500 space-y-0.5 mb-4 flex-1">
            {degrees.slice(0, 3).map((deg, i) => (
              <li key={i} className="flex items-start gap-1">
                <span className="text-primary mt-0.5">•</span>
                {deg}
              </li>
            ))}
          </ul>
          <div className="bg-orange-50 rounded-lg px-3 py-2 mb-4">
            <p className="text-xs font-semibold text-primary mb-0.5">
              {lang === 'bn' ? 'রোগী দেখার সময়' : 'Visiting Hours'}
            </p>
            <p className="text-xs text-gray-600">{visiting}</p>
          </div>
          {showBook && (
            <Link
              to={`/appointment?doctor=${doctor.id}`}
              className="block w-full text-center bg-primary hover:bg-primary-dark text-white font-semibold py-2.5 rounded-xl transition-colors text-sm"
            >
              {lang === 'bn' ? 'অ্যাপয়েন্টমেন্ট বুক' : 'Book Appointment'}
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}
