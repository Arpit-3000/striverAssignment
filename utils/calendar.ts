import { Holiday } from '@/types/calendar';

export const MONTHS = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December'
];

export const DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

export const getDaysInMonth = (date: Date): number => {
  return new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate();
};

export const getFirstDayOfMonth = (date: Date): number => {
  return new Date(date.getFullYear(), date.getMonth(), 1).getDay();
};

export const isSameDay = (date1: Date, date2: Date): boolean => {
  return date1.getDate() === date2.getDate() &&
         date1.getMonth() === date2.getMonth() &&
         date1.getFullYear() === date2.getFullYear();
};

export const isToday = (date: Date): boolean => {
  return isSameDay(date, new Date());
};

export const isDateInRange = (date: Date, start: Date | null, end: Date | null): boolean => {
  if (!start || !end) return false;
  return date >= start && date <= end;
};

export const formatDateKey = (date: Date): string => {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
};

export const formatMonthKey = (date: Date): string => {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;
};

// Mock holiday data
export const getHolidays = (year: number): Holiday[] => {
  return [
    { date: new Date(year, 0, 1), name: "New Year's Day", type: 'national' },
    { date: new Date(year, 1, 14), name: "Valentine's Day", type: 'cultural' },
    { date: new Date(year, 2, 17), name: "St. Patrick's Day", type: 'cultural' },
    { date: new Date(year, 6, 4), name: "Independence Day", type: 'national' },
    { date: new Date(year, 9, 31), name: "Halloween", type: 'cultural' },
    { date: new Date(year, 10, 28), name: "Thanksgiving", type: 'national' },
    { date: new Date(year, 11, 25), name: "Christmas Day", type: 'national' },
  ];
};

export const isHoliday = (date: Date, holidays: Holiday[]): Holiday | null => {
  return holidays.find(holiday => isSameDay(holiday.date, date)) || null;
};