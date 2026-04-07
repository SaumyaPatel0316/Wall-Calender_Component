import React from 'react';
import { startOfMonth, endOfMonth, startOfWeek, endOfWeek, eachDayOfInterval, format, isSameMonth, isSameDay, isWithinInterval, isToday } from 'date-fns';
import { clsx } from 'clsx';
import './CalendarGrid.css';

const CalendarGrid = ({ currentDate, startDate, endDate, onDateClick }) => {
  const monthStart = startOfMonth(currentDate);
  const monthEnd = endOfMonth(monthStart);
  const startDateGrid = startOfWeek(monthStart, { weekStartsOn: 1 });
  const endDateGrid = endOfWeek(monthEnd, { weekStartsOn: 1 });

  const dateFormat = "d";
  const days = eachDayOfInterval({
      start: startDateGrid,
      end: endDateGrid
  });

  const weekDays = ['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT', 'SUN'];

  return (
    <div className="calendar-grid-container">
      <div className="days-header">
        {weekDays.map(day => (
          <div className="day-name" key={day} style={{ color: day === 'SAT' || day === 'SUN' ? 'var(--accent-color)' : 'var(--text-secondary)' }}>
            {day}
          </div>
        ))}
      </div>
      <div className="days-grid">
        {days.map((day) => {
          const isSelectedStart = startDate && isSameDay(day, startDate);
          const isSelectedEnd = endDate && isSameDay(day, endDate);
          const isSelectedWithin = startDate && endDate && isWithinInterval(day, { start: startDate, end: endDate });
          const isCurrentMonth = isSameMonth(day, monthStart);
          const isTodayDate = isToday(day);
          const dayOfWeek = day.getDay();
          const isWeekend = dayOfWeek === 0 || dayOfWeek === 6;

          return (
            <div 
              key={day.toString()}
              className={clsx(
                "day-cell",
                !isCurrentMonth && "disabled",
                isTodayDate && !isSelectedStart && !isSelectedEnd && !isSelectedWithin && "today",
                isSelectedStart && "selected-start",
                isSelectedEnd && "selected-end",
                isSelectedWithin && !isSelectedStart && !isSelectedEnd && "selected-middle",
                isWeekend && isCurrentMonth && !isSelectedStart && !isSelectedEnd && !isSelectedWithin && "weekend-text"
              )}
              onClick={() => onDateClick(day)}
            >
              <div className="day-number">{format(day, dateFormat)}</div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
export default CalendarGrid;
