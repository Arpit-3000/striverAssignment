'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Edit3, Trash2, Save, X } from 'lucide-react';
import { Note, DateRange } from '@/types/calendar';
import { formatDateKey, formatMonthKey } from '@/utils/calendar';

interface NotesPanelProps {
  notes: Note[];
  selectedRange: DateRange;
  currentDate: Date;
  onAddNote: (content: string, dateRange?: DateRange, month?: string) => void;
  onUpdateNote: (id: string, content: string) => void;
  onDeleteNote: (id: string) => void;
}

export default function NotesPanel({
  notes,
  selectedRange,
  currentDate,
  onAddNote,
  onUpdateNote,
  onDeleteNote,
}: NotesPanelProps) {
  const [newNote, setNewNote] = useState('');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editContent, setEditContent] = useState('');
  const [noteType, setNoteType] = useState<'range' | 'month'>('range');

  const handleAddNote = () => {
    if (!newNote.trim()) return;

    if (noteType === 'range' && selectedRange.start && selectedRange.end) {
      onAddNote(newNote, selectedRange);
    } else {
      onAddNote(newNote, undefined, formatMonthKey(currentDate));
    }
    
    setNewNote('');
  };

  const handleEditNote = (note: Note) => {
    setEditingId(note.id);
    setEditContent(note.content);
  };

  const handleSaveEdit = () => {
    if (editingId && editContent.trim()) {
      onUpdateNote(editingId, editContent);
      setEditingId(null);
      setEditContent('');
    }
  };

  const handleCancelEdit = () => {
    setEditingId(null);
    setEditContent('');
  };

  const getRelevantNotes = () => {
    const currentMonthKey = formatMonthKey(currentDate);
    return notes.filter(note => {
      // Show notes for current month
      if (note.month === currentMonthKey) return true;
      
      // Show notes for selected date range
      if (note.dateRange && selectedRange.start && selectedRange.end) {
        const noteStart = note.dateRange.start;
        const noteEnd = note.dateRange.end;
        if (noteStart && noteEnd) {
          return (noteStart <= selectedRange.end && noteEnd >= selectedRange.start);
        }
      }
      
      return false;
    });
  };

  const relevantNotes = getRelevantNotes();
  const hasSelectedRange = selectedRange.start && selectedRange.end;

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.5 }}
      className="bg-white dark:bg-gray-800 rounded-2xl calendar-shadow p-6 h-fit"
    >
      <h2 className="text-xl font-bold text-gray-800 dark:text-gray-100 mb-4">
        Notes
      </h2>

      {/* Add new note */}
      <div className="space-y-3 mb-6">
        <div className="flex gap-2 mb-2">
          <button
            onClick={() => setNoteType('range')}
            disabled={!hasSelectedRange}
            className={`px-3 py-1 rounded-full text-xs font-medium transition-colors ${
              noteType === 'range' && hasSelectedRange
                ? 'bg-primary-500 text-white'
                : 'bg-gray-200 dark:bg-gray-700 text-gray-600 dark:text-gray-400'
            } ${!hasSelectedRange ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}`}
          >
            Date Range
          </button>
          <button
            onClick={() => setNoteType('month')}
            className={`px-3 py-1 rounded-full text-xs font-medium transition-colors ${
              noteType === 'month'
                ? 'bg-primary-500 text-white'
                : 'bg-gray-200 dark:bg-gray-700 text-gray-600 dark:text-gray-400 cursor-pointer'
            }`}
          >
            This Month
          </button>
        </div>

        <textarea
          value={newNote}
          onChange={(e) => setNewNote(e.target.value)}
          placeholder={
            noteType === 'range' && hasSelectedRange
              ? 'Add a note for selected dates...'
              : 'Add a note for this month...'
          }
          className="w-full p-3 border border-gray-300 dark:border-gray-600 rounded-lg resize-none focus:ring-2 focus:ring-primary-500 focus:border-transparent bg-white dark:bg-gray-700 text-gray-900 dark:text-gray-100"
          rows={3}
        />
        
        <motion.button
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          onClick={handleAddNote}
          disabled={!newNote.trim()}
          className="w-full flex items-center justify-center gap-2 px-4 py-2 bg-primary-500 hover:bg-primary-600 disabled:bg-gray-300 dark:disabled:bg-gray-600 text-white rounded-lg transition-colors disabled:cursor-not-allowed"
        >
          <Plus className="w-4 h-4" />
          Add Note
        </motion.button>
      </div>

      {/* Notes list */}
      <div className="space-y-3 max-h-96 overflow-y-auto">
        <AnimatePresence>
          {relevantNotes.map((note) => (
            <motion.div
              key={note.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              className="p-3 bg-gray-50 dark:bg-gray-700 rounded-lg"
            >
              {editingId === note.id ? (
                <div className="space-y-2">
                  <textarea
                    value={editContent}
                    onChange={(e) => setEditContent(e.target.value)}
                    className="w-full p-2 border border-gray-300 dark:border-gray-600 rounded resize-none focus:ring-2 focus:ring-primary-500 focus:border-transparent bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100"
                    rows={2}
                  />
                  <div className="flex gap-2">
                    <button
                      onClick={handleSaveEdit}
                      className="flex items-center gap-1 px-2 py-1 bg-green-500 hover:bg-green-600 text-white rounded text-sm transition-colors"
                    >
                      <Save className="w-3 h-3" />
                      Save
                    </button>
                    <button
                      onClick={handleCancelEdit}
                      className="flex items-center gap-1 px-2 py-1 bg-gray-500 hover:bg-gray-600 text-white rounded text-sm transition-colors"
                    >
                      <X className="w-3 h-3" />
                      Cancel
                    </button>
                  </div>
                </div>
              ) : (
                <>
                  <p className="text-gray-800 dark:text-gray-200 text-sm mb-2">
                    {note.content}
                  </p>
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-gray-500 dark:text-gray-400">
                      {note.dateRange?.start && note.dateRange?.end
                        ? `${formatDateKey(note.dateRange.start)} - ${formatDateKey(note.dateRange.end)}`
                        : 'Monthly note'}
                    </span>
                    <div className="flex gap-1">
                      <button
                        onClick={() => handleEditNote(note)}
                        className="p-1 text-gray-500 hover:text-primary-500 transition-colors"
                      >
                        <Edit3 className="w-3 h-3" />
                      </button>
                      <button
                        onClick={() => onDeleteNote(note.id)}
                        className="p-1 text-gray-500 hover:text-red-500 transition-colors"
                      >
                        <Trash2 className="w-3 h-3" />
                      </button>
                    </div>
                  </div>
                </>
              )}
            </motion.div>
          ))}
        </AnimatePresence>
        
        {relevantNotes.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-8 text-gray-500 dark:text-gray-400"
          >
            <p className="text-sm">No notes for this period</p>
          </motion.div>
        )}
      </div>
    </motion.div>
  );
}