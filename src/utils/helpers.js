export function generateTimeSlots(start, end, intervalMinutes = 20) {
  const slots = [];
  const [startH, startM] = start.split(':').map(Number);
  const [endH, endM] = end.split(':').map(Number);
  let current = startH * 60 + startM;
  const endTotal = endH * 60 + endM;

  while (current < endTotal) {
    const h = Math.floor(current / 60);
    const m = current % 60;
    const time = `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}`;
    const period = h >= 12 ? 'PM' : 'AM';
    const displayH = h > 12 ? h - 12 : h === 0 ? 12 : h;
    slots.push({
      value: time,
      label: `${displayH}:${String(m).padStart(2, '0')} ${period}`,
    });
    current += intervalMinutes;
  }
  return slots;
}

export function getAvailableDates(schedule, weeksAhead = 4) {
  const dates = [];
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const availableDays = schedule.map((s) => s.day);

  for (let i = 0; i < weeksAhead * 7; i++) {
    const date = new Date(today);
    date.setDate(today.getDate() + i);
    if (availableDays.includes(date.getDay())) {
      dates.push(date.toISOString().split('T')[0]);
    }
  }
  return dates;
}

export function getScheduleForDate(schedule, dateStr) {
  const date = new Date(dateStr + 'T00:00:00');
  const day = date.getDay();
  return schedule.find((s) => s.day === day);
}

export function formatDate(dateStr, lang = 'en') {
  const date = new Date(dateStr + 'T00:00:00');
  return date.toLocaleDateString(lang === 'bn' ? 'bn-BD' : 'en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
}

export function validatePhone(phone) {
  const cleaned = phone.replace(/\D/g, '');
  return cleaned.length >= 10 && cleaned.length <= 14;
}

export function validateRequired(value) {
  return value && value.trim().length > 0;
}

export function generateCalendarLink({ title, date, time, location }) {
  const start = new Date(`${date}T${time}:00`);
  const end = new Date(start.getTime() + 30 * 60000);
  const fmt = (d) => d.toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z';
  const params = new URLSearchParams({
    action: 'TEMPLATE',
    text: title,
    dates: `${fmt(start)}/${fmt(end)}`,
    details: `Appointment at Famous Specialized Hospital`,
    location,
  });
  return `https://calendar.google.com/calendar/render?${params}`;
}
