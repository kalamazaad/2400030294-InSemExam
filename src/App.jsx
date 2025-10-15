import React, { useState } from 'react';
import './App.css';


const initialStudents = [
  { id: 1, name: 'Abdul Kalam' },
  { id: 2, name: 'Pranathi' },
  { id: 3, name: 'Subham' },
  { id: 4, name: 'Arun Kumar' },
  { id: 5, name: 'Mallikarjun' },
  {id: 6, name: 'Taneesha' },
  {id: 7, name: 'Rohit' },
  {id: 8, name: 'Sowmya' },
  {id: 9, name: 'Ananya' },
  {id: 10, name: 'Karthik' },
];

export default function AttendanceTracker() {
 
  const [presentMap, setPresentMap] = useState(() =>
   
    Object.fromEntries(initialStudents.map(s => [s.id, false]))
  );

 
  const presentCount = Object.values(presentMap).filter(v => v).length;

 
  const togglePresent = (id) => {
    setPresentMap(prev => ({
      ...prev,
      [id]: !prev[id],
    }));
  };


  const resetAll = () => {
    setPresentMap(prev => Object.fromEntries(
      Object.keys(prev).map(k => [k, false])
    ));
  };

  return (
    <div className="attendance-card">
      <h2 className="attendance-title">Attendance Tracker</h2>

      <div className="attendance-summary">
        <span className="badge">{presentCount} Present</span>
        <span className="subtle">Total students: {initialStudents.length}</span>
        <button className="reset-btn" onClick={resetAll} aria-label="Reset attendance">
          Reset
        </button>
      </div>

      <ul className="student-list" aria-label="Student list">
        {initialStudents.map(student => (
          <li key={student.id} className="student-item">
            <label className="checkbox-label">
              <input
                type="checkbox"
                checked={!!presentMap[student.id]}
                onChange={() => togglePresent(student.id)}
              />
              <span className="student-name">{student.name}</span>
            </label>
          </li>
        ))}
      </ul>
    </div>
  );
}