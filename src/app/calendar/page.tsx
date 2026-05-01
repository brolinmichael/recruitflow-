"use client";

import { useState } from 'react';
import { ChevronLeft, ChevronRight, Calendar as CalendarIcon, Plus } from 'lucide-react';
import styles from './calendar.module.css';

// Mock Events Data
const MOCK_EVENTS = [
  { id: 1, date: '2026-05-10', title: 'Frontend Developer Interview - Alice', type: 'interview' },
  { id: 2, date: '2026-05-12', title: 'Backend Engineer Interview - Bob', type: 'interview' },
  { id: 3, date: '2026-05-12', title: 'Team Sync', type: 'meeting' },
  { id: 4, date: '2026-05-15', title: 'Product Manager Final Round', type: 'interview' },
  { id: 5, date: '2026-05-20', title: 'HR Onboarding', type: 'meeting' },
  { id: 6, date: '2026-05-22', title: 'UI/UX Designer Interview', type: 'interview' },
  { id: 7, date: '2026-05-28', title: 'Data Scientist Interview', type: 'interview' },
];

export default function CalendarPage() {
  // Set default state to May 2026
  const [currentDate, setCurrentDate] = useState(new Date(2026, 4, 1)); 

  const daysInMonth = new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 0).getDate();
  const firstDayOfMonth = new Date(currentDate.getFullYear(), currentDate.getMonth(), 1).getDay();

  const monthName = currentDate.toLocaleString('default', { month: 'long' });
  const year = currentDate.getFullYear();

  const handlePrevMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1));
  };

  const handleNextMonth = () => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1));
  };

  const getEventsForDate = (day: number) => {
    const dateString = `${year}-${String(currentDate.getMonth() + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
    return MOCK_EVENTS.filter(event => event.date === dateString);
  };

  const today = new Date();
  const isCurrentMonth = today.getMonth() === currentDate.getMonth() && today.getFullYear() === currentDate.getFullYear();
  const currentDay = today.getDate();

  const weekdays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h1 className={styles.title}>Calendar & Events</h1>
        <button className="btn-primary" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <Plus size={16} />
          New Event
        </button>
      </div>

      <div className={styles.calendarCard}>
        <div className={styles.calendarHeader}>
          <div className={styles.monthNav}>
            <button className={styles.navButton} onClick={handlePrevMonth}>
              <ChevronLeft size={20} />
            </button>
            <h2 className={styles.monthTitle}>{monthName} {year}</h2>
            <button className={styles.navButton} onClick={handleNextMonth}>
              <ChevronRight size={20} />
            </button>
          </div>
          <div style={{ display: 'flex', gap: '1rem' }}>
            <span className="badge badge-success">Interviews</span>
            <span className="badge badge-warning">Meetings</span>
          </div>
        </div>

        <div className={styles.weekdays}>
          {weekdays.map(day => (
            <div key={day}>{day}</div>
          ))}
        </div>

        <div className={styles.daysGrid}>
          {Array.from({ length: firstDayOfMonth }).map((_, index) => (
            <div key={`empty-${index}`} className={`${styles.dayCell} ${styles.empty}`}></div>
          ))}
          
          {Array.from({ length: daysInMonth }).map((_, index) => {
            const day = index + 1;
            const events = getEventsForDate(day);
            const isToday = isCurrentMonth && day === currentDay;

            return (
              <div key={day} className={`${styles.dayCell} ${isToday ? styles.today : ''}`}>
                <div className={styles.dayNumber}>{day}</div>
                <div className={styles.eventsList}>
                  {events.map(event => (
                    <div key={event.id} className={`${styles.event} ${styles[event.type]}`} title={event.title}>
                      {event.title}
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
