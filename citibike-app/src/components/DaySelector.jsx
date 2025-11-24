import React from 'react';
import './DaySelector.css';

const DaySelector = ({ selectedDays, onChange }) => {
  const days = [
    { id: 'mon', label: 'Mon', fullName: 'Monday' },
    { id: 'tue', label: 'Tue', fullName: 'Tuesday' },
    { id: 'wed', label: 'Wed', fullName: 'Wednesday' },
    { id: 'thu', label: 'Thu', fullName: 'Thursday' },
    { id: 'fri', label: 'Fri', fullName: 'Friday' },
    { id: 'sat', label: 'Sat', fullName: 'Saturday' },
    { id: 'sun', label: 'Sun', fullName: 'Sunday' }
  ];

  const toggleDay = (dayId) => {
    if (selectedDays.includes(dayId)) {
      onChange(selectedDays.filter(d => d !== dayId));
    } else {
      onChange([...selectedDays, dayId]);
    }
  };

  const selectWeekdays = () => {
    onChange(['mon', 'tue', 'wed', 'thu', 'fri']);
  };

  const selectWeekend = () => {
    onChange(['sat', 'sun']);
  };

  const selectAll = () => {
    onChange(days.map(d => d.id));
  };

  const clearAll = () => {
    onChange([]);
  };

  return (
    <div className="day-selector">
      <div className="day-selector-header">
        <span className="day-selector-label">Select Days</span>
        <div className="day-selector-actions">
          <button
            type="button"
            className="day-action-btn"
            onClick={selectWeekdays}
          >
            Weekdays
          </button>
          <button
            type="button"
            className="day-action-btn"
            onClick={selectWeekend}
          >
            Weekend
          </button>
          {selectedDays.length > 0 && (
            <button
              type="button"
              className="day-action-btn clear"
              onClick={clearAll}
            >
              Clear
            </button>
          )}
        </div>
      </div>

      <div className="day-chips">
        {days.map(day => (
          <button
            key={day.id}
            type="button"
            className={`day-chip ${selectedDays.includes(day.id) ? 'selected' : ''}`}
            onClick={() => toggleDay(day.id)}
            aria-label={`${selectedDays.includes(day.id) ? 'Deselect' : 'Select'} ${day.fullName}`}
            aria-pressed={selectedDays.includes(day.id)}
          >
            {day.label}
          </button>
        ))}
      </div>
    </div>
  );
};

export default DaySelector;
