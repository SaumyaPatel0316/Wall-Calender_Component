import React, { useState, useEffect } from 'react';
import SpiralBinding from '../SpiralBinding/SpiralBinding';
import CalendarGrid from '../CalendarGrid/CalendarGrid';
import NotesArea from '../NotesArea/NotesArea';
import './CalendarLayout.css';
import { format, addMonths, subMonths, setMonth } from 'date-fns';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const CalendarLayout = () => {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [startDate, setStartDate] = useState(null);
  const [endDate, setEndDate] = useState(null);
  
  // To keep track of which day to show notes for. Default to today, or clicked date.
  const [activeNoteDate, setActiveNoteDate] = useState(new Date());

  const handleNextMonth = () => setCurrentDate(addMonths(currentDate, 1));
  const handlePrevMonth = () => setCurrentDate(subMonths(currentDate, 1));

  const monthImages = [
    "https://loremflickr.com/1200/800/winter,blue?lock=11",      // Jan (Winter Blue)
    "https://loremflickr.com/1200/800/lake,darkblue?lock=12",    // Feb (Dark Blue)
    "https://loremflickr.com/1200/800/forest,green?lock=13",     // Mar (Spring Green)
    "https://loremflickr.com/1200/800/grass,lightgreen?lock=14", // Apr (Light Green)
    "https://loremflickr.com/1200/800/sunflower,yellow?lock=15", // May (Warm Yellow)
    "https://loremflickr.com/1200/800/desert,orange?lock=16",    // Jun (Summer Orange)
    "https://loremflickr.com/1200/800/canyon,orange?lock=17",    // Jul (Dark Orange)
    "https://loremflickr.com/1200/800/sunset,red?lock=18",       // Aug (Late Summer Red)
    "https://loremflickr.com/1200/800/flower,purple?lock=19",    // Sep (Autumn Purple)
    "https://loremflickr.com/1200/800/mountain,violet?lock=20",  // Oct (Violet)
    "https://loremflickr.com/1200/800/nightsky,indigo?lock=21",  // Nov (Cold Indigo)
    "/hero_image.png"                                            // Dec (Default Blue)
  ];
  const currentImage = monthImages[currentDate.getMonth()];

  const handleDateClick = (date) => {
    setActiveNoteDate(date); // Show notes for the clicked day
    
    // Range logic
    if (!startDate || (startDate && endDate)) {
      setStartDate(date);
      setEndDate(null);
    } else if (startDate && !endDate) {
      if (date < startDate) {
        setStartDate(date);
      } else {
        setEndDate(date);
      }
    }
  };

  const handleThemeShift = () => {
    // Dynamic theme colors could be computed based on the month
    const month = currentDate.getMonth();
    // Simplified theme logic to shift --accent-color based on season.
    const colors = [
      '#0284c7', // Jan (Winter Blue)
      '#0369a1', // Feb
      '#16a34a', // Mar (Spring Green)
      '#22c55e', // Apr
      '#eab308', // May (Warm Yellow)
      '#f59e0b', // Jun (Summer Orange)
      '#ea580c', // Jul
      '#dc2626', // Aug (Late Summer Red)
      '#c026d3', // Sep (Autumn Purple)
      '#9333ea', // Oct
      '#4f46e5', // Nov (Cold Indigo)
      '#2563eb'  // Dec 
    ];
    document.documentElement.style.setProperty('--accent-color', colors[month]);
  };

  useEffect(() => {
    handleThemeShift();
  }, [currentDate]);

  return (
    <div className="calendar-wrapper">
      <SpiralBinding />
      <div className="calendar-body">
        
        <header className="calendar-header">
          <div className="hero-image-container">
            <img src={currentImage} alt={`Calendar for ${format(currentDate, 'MMMM')}`} className="hero-image" />
          </div>
          <div className="calendar-banner">
            <button className="nav-btn" onClick={handlePrevMonth}><ChevronLeft size={24} /></button>
            <div className="month-display">
              <span className="year">{format(currentDate, 'yyyy')}</span>
              <select 
                className="month-select" 
                value={currentDate.getMonth()}
                onChange={(e) => setCurrentDate(setMonth(currentDate, parseInt(e.target.value, 10)))}
              >
                {Array.from({length: 12}).map((_, i) => (
                  <option key={i} value={i}>
                    {format(new Date(2024, i, 1), 'MMMM').toUpperCase()}
                  </option>
                ))}
              </select>
            </div>
            <button className="nav-btn" onClick={handleNextMonth}><ChevronRight size={24} /></button>
          </div>
        </header>

        <div className="calendar-content">
          <NotesArea activeDate={activeNoteDate} />
          <CalendarGrid 
            currentDate={currentDate} 
            startDate={startDate} 
            endDate={endDate} 
            onDateClick={handleDateClick} 
          />
        </div>

      </div>
    </div>
  );
};

export default CalendarLayout;
