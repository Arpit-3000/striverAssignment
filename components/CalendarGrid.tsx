'use client';

import { motion } from 'framer-motion';
import DayCell from './DayCell';
import { DAYS, getDaysInMonth, getFirstDayOfMonth, getHolidays, isHoliday } from '@/utils/calendar';
import { DateRange } from '@/types/calendar';

interface CalendarGridProps {
  currentDate: Date;
  selectedRange: DateRange;
  onDateClick: (date: Date) => void;
}

export default function CalendarGrid({
  currentDate,
  selectedRange,
  onDateClick,
}: CalendarGridProps) {
  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();
  const daysInMonth = getDaysInMonth(currentDate);
  const firstDayOfMonth = getFirstDayOfMonth(currentDate);
  const holidays = getHolidays(year);

  // Generate calendar days
  const calendarDays = [];
  
  // Previous month's trailing days
  const prevMonth = new Date(year, month - 1, 1);
  const daysInPrevMonth = getDaysInMonth(prevMonth);
  
  for (let i = firstDayOfMonth - 1; i >= 0; i--) {
    const day = daysInPrevMonth - i;
    const date = new Date(year, month - 1, day);
    calendarDays.push({ date, isCurrentMonth: false });
  }

  // Current month's days
  for (let day = 1; day <= daysInMonth; day++) {
    const date = new Date(year, month, day);
    calendarDays.push({ date, isCurrentMonth: true });
  }

  // Next month's leading days
  const remainingCells = 42 - calendarDays.length; // 6 rows × 7 days
  for (let day = 1; day <= remainingCells; day++) {
    const date = new Date(year, month + 1, day);
    calendarDays.push({ date, isCurrentMonth: false });
  }

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="bg-white dark:bg-gray-800 overflow-hidden"
    >
      {/* Days of week header */}
      <div className="grid grid-cols-7 border-b border-gray-200 dark:border-gray-700">
        {DAYS.map((day) => (
          <div
            key={day}
            className="p-3 text-center text-sm font-semibold text-gray-600 dark:text-gray-400 bg-gray-50 dark:bg-gray-750"
          >
            {day}
          </div>
        ))}
      </div>

      {/* Calendar grid */}
      <div className="grid grid-cols-7 gap-px bg-gray-200 dark:bg-gray-700">
        {calendarDays.map(({ date, isCurrentMonth }, index) => {
          const holiday = isCurrentMonth ? isHoliday(date, holidays) : null;
          
          return (
            <div key={index} className="bg-white dark:bg-gray-800">
              <DayCell
                date={date}
                isCurrentMonth={isCurrentMonth}
                selectedRange={selectedRange}
                onDateClick={onDateClick}
                holiday={holiday}
              />
            </div>
          );
        })}
      </div>
    </motion.div>
  );
}