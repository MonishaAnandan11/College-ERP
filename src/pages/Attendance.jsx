import React, { useState, useEffect } from 'react';
import { api } from '../services/api';

const Attendance = () => {
  const [students, setStudents] = useState([]);
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [records, setRecords] = useState([]);
  const userRole = localStorage.getItem('userRole');
  const userName = localStorage.getItem('userName');

  useEffect(() => { 
    if (userRole === 'student') {
      fetchMyAttendance();
    } else {
      fetchStudents(); 
    }
  }, []);

  const fetchStudents = async () => {
    const { data } = await api.get('/students');
    setStudents(data);
  };

  const fetchMyAttendance = async () => {
    const { data } = await api.get('/attendance');
    setRecords(data.filter(r => r.studentName === userName));
  };

  const markAttendance = async (student, status) => {
    await api.post('/attendance', {
      studentId: student.id,
      studentName: student.name,
      status,
      date
    });
    alert(`Marked ${student.name} as ${status} for ${date}`);
  };

  if (userRole === 'student') {
    return (
      <div>
        <h1>My Attendance</h1>
        <table className="data-table">
          <thead>
            <tr>
              <th>Date</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {records.map(r => (
              <tr key={r.id}>
                <td>{r.date}</td>
                <td style={{ color: r.status === 'Present' ? 'green' : 'red', fontWeight: 'bold' }}>{r.status}</td>
              </tr>
            ))}
            {records.length === 0 && (
              <tr><td colSpan="2">No attendance records found.</td></tr>
            )}
          </tbody>
        </table>
      </div>
    );
  }

  return (
    <div>
      <div className="page-header">
        <h1>Mark Attendance</h1>
        <input 
          type="date" 
          value={date} 
          onChange={e => setDate(e.target.value)} 
          style={{ padding: '8px' }}
        />
      </div>

      <table className="data-table">
        <thead>
          <tr>
            <th>Student Name</th>
            <th>Register Number</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {students.map(student => (
            <tr key={student.id}>
              <td>{student.name}</td>
              <td>{student.registerNumber}</td>
              <td className="action-btns">
                <button onClick={() => markAttendance(student, 'Present')} style={{backgroundColor: '#28a745'}}>Present</button>
                <button onClick={() => markAttendance(student, 'Absent')} className="btn-danger">Absent</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Attendance;
