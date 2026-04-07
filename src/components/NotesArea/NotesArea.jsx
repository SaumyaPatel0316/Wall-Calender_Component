import React, { useState, useEffect } from 'react';
import { format } from 'date-fns';
import './NotesArea.css';

const NotesArea = ({ activeDate }) => {
  const [note, setNote] = useState('');
  
  const dateKey = activeDate ? format(activeDate, 'yyyy-MM-dd') : null;

  useEffect(() => {
    if (dateKey) {
      const savedNote = localStorage.getItem(`calendar-note-${dateKey}`);
      setNote(savedNote || '');
    }
  }, [dateKey]);

  const handleNoteChange = (e) => {
    const val = e.target.value;
    setNote(val);
    if (dateKey) {
      localStorage.setItem(`calendar-note-${dateKey}`, val);
    }
  };

  return (
    <div className="notes-container">
      <h3 className="notes-title">Notes</h3>
      {activeDate ? (
        <div className="notes-date-label">{format(activeDate, 'MMM do, yyyy')}</div>
      ) : null}
      
      <div className="notes-lines-wrapper">
        <textarea 
          className="notes-textarea" 
          value={note}
          onChange={handleNoteChange}
          placeholder="Jot down notes here..."
        />
        <div className="notes-lines">
          {Array.from({ length: 12 }).map((_, i) => (
             <div key={i} className="note-line"></div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default NotesArea;
