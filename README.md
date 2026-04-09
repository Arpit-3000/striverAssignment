# Interactive Wall Calendar

A beautiful, modern wall calendar built with Next.js, React, and Tailwind CSS. Features a stunning UI inspired by physical hanging calendars with smooth animations and comprehensive functionality.

![Interactive Wall Calendar](https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1200&h=600&fit=crop)

VERCEL LINK - (https://striver-assignment-gules.vercel.app/)
## ✨ Features


### 🎨 Modern UI Design
- **Authentic Wall Calendar Look**: Complete with spiral binding at the top
- **Integrated Layout**: Hero image displayed above the calendar within the same frame
- **Rectangle Frame**: Entire calendar wrapped in a realistic calendar frame with depth
- **Responsive Layout**: 
  - Desktop: Calendar frame with notes panel on the side
  - Mobile: Stacked layout with full-width calendar frame
- **Beautiful Styling**: Paper texture, realistic shadows, and spiral binding details
- **Smooth Animations**: Framer Motion powered transitions and hover effects

### 📅 Calendar Functionality
- **Month Navigation**: Previous/Next month with smooth transitions
- **Current Month Display**: Full calendar grid (Sun-Sat)
- **Date Range Selection**:
  - Click to select start date
  - Click again to select end date
  - Visual highlighting of selected range
  - Smart selection logic (end date cannot be before start)
  - Same-day selection support

### 📝 Notes System
- **Flexible Note Types**:
  - Date range notes (for selected date ranges)
  - Monthly notes (for entire months)
- **Full CRUD Operations**: Create, read, update, delete notes
- **Persistent Storage**: All notes saved to localStorage
- **Smart Display**: Shows relevant notes based on current month and selected dates

### ✨ Extra Features (All Implemented)
1. **Smooth Animations**: Hover effects, selection animations, page transitions
2. **Theme Toggle**: Light/Dark mode with system preference detection
3. **Today Highlight**: Current date prominently highlighted
4. **Holiday Markers**: Mock holiday data with visual indicators
5. **Dynamic Hero Images**: Different seasonal images for each month
6. **Page Flip Animation**: Subtle transitions when changing months

### 📱 Responsive Design
- **Desktop**: Calendar frame with spiral binding, notes panel on the right
- **Tablet**: Adjusted layout maintaining the calendar frame integrity
- **Mobile**: Full-width calendar frame with notes below
- **Touch Optimized**: All interactions work perfectly on touch devices

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/Arpit-3000/calendar.git
   cd calendar
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   ```

3. **Run the development server**
   ```bash
   npm run dev
   # or
   yarn dev
   ```

4. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

### Build for Production

```bash
npm run build
npm start
```

## 🏗️ Project Structure

```
├── app/
│   ├── globals.css          # Global styles and Tailwind imports
│   ├── layout.tsx           # Root layout component
│   └── page.tsx             # Main page component
├── components/
│   ├── CalendarGrid.tsx     # Main calendar grid component
│   ├── CalendarHeader.tsx   # Calendar header with navigation
│   ├── DayCell.tsx          # Individual day cell component
│   ├── HeroImage.tsx        # Hero image component
│   ├── InteractiveWallCalendar.tsx  # Main calendar container
│   └── NotesPanel.tsx       # Notes management panel
├── data/
│   └── heroImages.ts        # Hero image data for each month
├── types/
│   └── calendar.ts          # TypeScript type definitions
├── utils/
│   ├── calendar.ts          # Calendar utility functions
│   └── storage.ts           # localStorage utility functions
├── next.config.js           # Next.js configuration
├── tailwind.config.js       # Tailwind CSS configuration
└── package.json             # Project dependencies
```

## 🎯 Key Components

### InteractiveWallCalendar
Main container component that manages all state and coordinates between child components.

### CalendarGrid
Renders the calendar grid with proper month layout, handles date selection logic, and displays holidays.

### DayCell
Individual day component with hover effects, selection states, and holiday indicators.

### NotesPanel
Complete notes management system with create, edit, delete functionality and smart filtering.

### HeroImage
Dynamic hero image component with seasonal images and smooth transitions.

## 🛠️ Technologies Used

- **Next.js 14**: React framework with App Router
- **React 18**: Modern React with hooks
- **TypeScript**: Type-safe development
- **Tailwind CSS**: Utility-first CSS framework
- **Framer Motion**: Smooth animations and transitions
- **Lucide React**: Beautiful icon library

## 🎨 Design Features

### Color Scheme
- **Primary**: Blue tones for selections and accents
- **Neutral**: Gray scale for text and backgrounds
- **Semantic**: Red for holidays, green for actions

### Animations
- **Fade In**: Component mounting animations
- **Scale**: Hover and tap feedback
- **Slide**: Month transition effects
- **Bounce**: Subtle emphasis animations

### Responsive Breakpoints
- **Mobile**: < 1024px (stacked layout with full-width calendar frame)
- **Desktop**: > 1024px (calendar frame with side notes panel)

## 📱 Usage Guide

### Selecting Date Ranges
1. Click on a start date (highlighted in blue)
2. Click on an end date (highlighted in darker blue)
3. The range between dates is highlighted in light blue
4. Click anywhere to start a new selection

### Managing Notes
1. Select a date range or use "This Month" option
2. Type your note in the textarea
3. Click "Add Note" to save
4. Edit notes by clicking the edit icon
5. Delete notes by clicking the trash icon

### Theme Toggle
- Click the sun/moon icon in the header to switch themes
- Theme preference is saved to localStorage

### Navigation
- Use arrow buttons to navigate between months
- Hero image automatically updates for each month

## 🔧 Customization

### Adding New Hero Images
Edit `data/heroImages.ts` to add or modify seasonal images:

```typescript
export const HERO_IMAGES: HeroImage[] = [
  {
    url: 'your-image-url',
    alt: 'Image description',
    month: 0, // January (0-11)
  },
  // ... more images
];
```

### Modifying Holidays
Edit `utils/calendar.ts` to customize holiday data:

```typescript
export const getHolidays = (year: number): Holiday[] => {
  return [
    { date: new Date(year, 0, 1), name: "New Year's Day", type: 'national' },
    // ... more holidays
  ];
};
```

### Styling Customization
Modify `tailwind.config.js` for custom colors, animations, or breakpoints.

## 🚀 Performance Features

- **Image Optimization**: Next.js Image component with proper sizing
- **Lazy Loading**: Components load as needed
- **Efficient Re-renders**: Optimized state management
- **Local Storage**: Fast data persistence
- **Responsive Images**: Proper sizing for different screen sizes

## 🧪 Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## 📄 License

This project is licensed under the ISC License.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📞 Support

For questions or issues, please open an issue on GitHub.

---

**Built with ❤️ using Next.js, React, and Tailwind CSS**
