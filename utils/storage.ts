import { Note } from '@/types/calendar';

const STORAGE_KEYS = {
  NOTES: 'calendar-notes',
  THEME: 'calendar-theme',
} as const;

export const saveNotes = (notes: Note[]): void => {
  try {
    localStorage.setItem(STORAGE_KEYS.NOTES, JSON.stringify(notes));
  } catch (error) {
    console.error('Failed to save notes:', error);
  }
};

export const loadNotes = (): Note[] => {
  try {
    const stored = localStorage.getItem(STORAGE_KEYS.NOTES);
    if (!stored) return [];
    
    const notes = JSON.parse(stored);
    return notes.map((note: any) => ({
      ...note,
      createdAt: new Date(note.createdAt),
      updatedAt: new Date(note.updatedAt),
      dateRange: note.dateRange ? {
        start: note.dateRange.start ? new Date(note.dateRange.start) : null,
        end: note.dateRange.end ? new Date(note.dateRange.end) : null,
      } : undefined,
    }));
  } catch (error) {
    console.error('Failed to load notes:', error);
    return [];
  }
};

export const saveTheme = (theme: 'light' | 'dark'): void => {
  try {
    localStorage.setItem(STORAGE_KEYS.THEME, theme);
  } catch (error) {
    console.error('Failed to save theme:', error);
  }
};

export const loadTheme = (): 'light' | 'dark' => {
  try {
    const stored = localStorage.getItem(STORAGE_KEYS.THEME);
    return (stored as 'light' | 'dark') || 'light';
  } catch (error) {
    console.error('Failed to load theme:', error);
    return 'light';
  }
};