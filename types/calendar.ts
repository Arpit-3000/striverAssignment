export interface DateRange {
  start: Date | null;
  end: Date | null;
}

export interface Note {
  id: string;
  content: string;
  dateRange?: DateRange;
  month?: string; // YYYY-MM format
  createdAt: Date;
  updatedAt: Date;
}

export interface Holiday {
  date: Date;
  name: string;
  type: 'national' | 'religious' | 'cultural';
}

export interface CalendarState {
  currentDate: Date;
  selectedRange: DateRange;
  notes: Note[];
  theme: 'light' | 'dark';
  currentHeroImage: string;
}

export interface HeroImage {
  url: string;
  alt: string;
  month: number; // 0-11
}