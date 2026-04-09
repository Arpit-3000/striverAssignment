'use client';

import { motion } from 'framer-motion';
import { isToday, isSameDay, isDateInRange } from '@/utils/calendar';
import { DateRange, Holiday } from '@/types/calendar';

interface DayCellProps {
  date: Date;
  isCurrentMonth: boolean;
  selectedRange: DateRange;
  onDateClick: (date: Date) => void;
  holiday?: Holiday | null;
}

export default function DayCell({
  date,
  isCurrentMonth,
  selectedRange,
  onDateClick,
  holiday,
}: DayCellProps) {
  const { start, end } = selectedRange;
  const isStart = start && isSameDay(date, start);
  const isEnd = end && isSameDay(date, end);
  const inRange = isDateInRange(date, start, end) && !isStart && !isEnd;
  const todayDate = isToday(date);

  const getCellClasses = () => {
    let classes = 'day-cell w-full h-12 md:h-14 flex items-center justify-center rounded-lg text-sm md:text-base font-medium ';
    
    if (!isCurrentMonth) {
      classes += 'text-gray-300 dark:text-gray-600 ';
    } else {
      classes += 'text-gray-700 dark:text-gray-200 ';
    }

    if (isStart) {
      classes += 'day-selected-start ';
    } else if (isEnd) {
      classes += 'day-selected-end ';
    } else if (inRange) {
      classes += 'day-in-range ';
    } else if (holiday) {
      classes += 'day-holiday ';
    } else {
      classes += 'hover:bg-gray-100 dark:hover:bg-gray-700 ';
    }

    if (todayDate && !isStart && !isEnd) {
      classes += 'day-today ';
    }

    return classes;
  };

  return (
    <motion.button
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.2, delay: Math.random() * 0.1 }}
      onClick={() => onDateClick(date)}
      className={getCellClasses()}
      disabled={!isCurrentMonth}
      title={holiday ? holiday.name : undefined}
    >
      <span className="relative">
        {date.getDate()}
        {holiday && (
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            className="absolute -top-1 -right-1 w-2 h-2 bg-red-500 rounded-full"
          />
        )}
      </span>
    </motion.button>
  );
}