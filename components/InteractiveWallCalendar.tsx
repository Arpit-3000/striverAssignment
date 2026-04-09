'use client';

import { useState, useEffect, useCallback } from 'react';
import { motion } from 'framer-motion';
import CalendarHeader from './CalendarHeader';
import CalendarGrid from './CalendarGrid';
import HeroImage from './HeroImage';
import NotesPanel from './NotesPanel';
import { DateRange, Note, CalendarState } from '@/types/calendar';
import { getHeroImageForMonth } from '@/data/heroImages';
import { saveNotes, loadNotes, saveTheme, loadTheme } from '@/utils/storage';
import { isSameDay } from '@/utils/calendar';

export default function InteractiveWallCalendar() {
  const [state, setState] = useState<CalendarState>({
    currentDate: new Date(),
    selectedRange: { start: null, end: null },
    notes: [],
    theme: 'light',
    currentHeroImage: '',
  });

  // Load data from localStorage on mount
  useEffect(() => {
    const savedNotes = loadNotes();
    const savedTheme = loadTheme();
    const currentMonth = new Date().getMonth();
    const heroImage = getHeroImageForMonth(currentMonth);

    setState(prev => ({
      ...prev,
      notes: savedNotes,
      theme: savedTheme,
      currentHeroImage: heroImage.url,
    }));

    // Apply theme to document
    if (savedTheme === 'dark') {
      document.documentElement.classList.add('dark');
    }
  }, []);

  // Update hero image when month changes
  useEffect(() => {
    const heroImage = getHeroImageForMonth(state.currentDate.getMonth());
    setState(prev => ({
      ...prev,
      currentHeroImage: heroImage.url,
    }));
  }, [state.currentDate]);

  const handlePreviousMonth = useCallback(() => {
    setState(prev => ({
      ...prev,
      currentDate: new Date(prev.currentDate.getFullYear(), prev.currentDate.getMonth() - 1, 1),
      selectedRange: { start: null, end: null }, // Reset selection when changing months
    }));
  }, []);

  const handleNextMonth = useCallback(() => {
    setState(prev => ({
      ...prev,
      currentDate: new Date(prev.currentDate.getFullYear(), prev.currentDate.getMonth() + 1, 1),
      selectedRange: { start: null, end: null }, // Reset selection when changing months
    }));
  }, []);

  const handleDateClick = useCallback((date: Date) => {
    setState(prev => {
      const { start, end } = prev.selectedRange;

      // If no start date, set as start
      if (!start) {
        return {
          ...prev,
          selectedRange: { start: date, end: null },
        };
      }

      // If start exists but no end, set as end (or new start if before current start)
      if (!end) {
        if (date < start) {
          return {
            ...prev,
            selectedRange: { start: date, end: null },
          };
        } else if (isSameDay(date, start)) {
          // Same day selection
          return {
            ...prev,
            selectedRange: { start: date, end: date },
          };
        } else {
          return {
            ...prev,
            selectedRange: { start, end: date },
          };
        }
      }

      // If both start and end exist, start new selection
      return {
        ...prev,
        selectedRange: { start: date, end: null },
      };
    });
  }, []);

  const handleThemeToggle = useCallback(() => {
    setState(prev => {
      const newTheme = prev.theme === 'light' ? 'dark' : 'light';
      saveTheme(newTheme);
      
      if (newTheme === 'dark') {
        document.documentElement.classList.add('dark');
      } else {
        document.documentElement.classList.remove('dark');
      }

      return { ...prev, theme: newTheme };
    });
  }, []);

  const handleAddNote = useCallback((content: string, dateRange?: DateRange, month?: string) => {
    const newNote: Note = {
      id: Date.now().toString(),
      content,
      dateRange,
      month,
      createdAt: new Date(),
      updatedAt: new Date(),
    };

    setState(prev => {
      const updatedNotes = [...prev.notes, newNote];
      saveNotes(updatedNotes);
      return { ...prev, notes: updatedNotes };
    });
  }, []);

  const handleUpdateNote = useCallback((id: string, content: string) => {
    setState(prev => {
      const updatedNotes = prev.notes.map(note =>
        note.id === id
          ? { ...note, content, updatedAt: new Date() }
          : note
      );
      saveNotes(updatedNotes);
      return { ...prev, notes: updatedNotes };
    });
  }, []);

  const handleDeleteNote = useCallback((id: string) => {
    setState(prev => {
      const updatedNotes = prev.notes.filter(note => note.id !== id);
      saveNotes(updatedNotes);
      return { ...prev, notes: updatedNotes };
    });
  }, []);

  const currentHeroImage = getHeroImageForMonth(state.currentDate.getMonth());

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 transition-colors duration-300">
      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col lg:flex-row gap-8 items-start justify-center">
          {/* Wall Calendar Container */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="flex-1 max-w-2xl mx-auto"
          >
            {/* Calendar Frame with Spiral Binding */}
            <div className="calendar-frame overflow-hidden">
              {/* Spiral Binding */}
              <div className="spiral-binding dark:from-gray-700 dark:via-gray-600 dark:to-gray-500">
                <div className="flex space-x-4">
                  {[...Array(12)].map((_, i) => (
                    <div
                      key={i}
                      className="spiral-hole dark:from-gray-500 dark:to-gray-700"
                    />
                  ))}
                </div>
              </div>
              
              {/* Calendar Content */}
              <div className="pt-8 bg-white dark:bg-gray-800">
                {/* Hero Image */}
                <div className="px-6 pt-4 pb-2">
                  <HeroImage
                    heroImage={currentHeroImage}
                    className="h-48 md:h-64 w-full"
                  />
                </div>

                {/* Calendar Header */}
                <CalendarHeader
                  currentDate={state.currentDate}
                  onPreviousMonth={handlePreviousMonth}
                  onNextMonth={handleNextMonth}
                  theme={state.theme}
                  onThemeToggle={handleThemeToggle}
                />

                {/* Calendar Grid */}
                <CalendarGrid
                  currentDate={state.currentDate}
                  selectedRange={state.selectedRange}
                  onDateClick={handleDateClick}
                />
              </div>
            </div>
          </motion.div>

          {/* Notes Panel */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="w-full lg:w-80 lg:flex-shrink-0 mx-auto lg:mx-0"
          >
            <NotesPanel
              notes={state.notes}
              selectedRange={state.selectedRange}
              currentDate={state.currentDate}
              onAddNote={handleAddNote}
              onUpdateNote={handleUpdateNote}
              onDeleteNote={handleDeleteNote}
            />
          </motion.div>
        </div>
      </div>
    </div>
  );
}