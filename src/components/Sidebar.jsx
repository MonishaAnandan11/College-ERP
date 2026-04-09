import React from 'react';
import { NavLink } from 'react-router-dom';
import '../styles/dashboard.css';

const Sidebar = () => {
  const userRole = localStorage.getItem('userRole');

  return (
    <div className="sidebar">
      <h1 className="logo">College ERP</h1>
      <ul className="nav-links">
        <li><NavLink to="/">{userRole === 'student' ? 'My Profile' : 'Dashboard'}</NavLink></li>
        {userRole !== 'student' && (
          <>
            <li><NavLink to="/students">Students</NavLink></li>
            <li><NavLink to="/faculty">Faculty</NavLink></li>
            <li><NavLink to="/attendance">Attendance</NavLink></li>
            <li><NavLink to="/results">Results</NavLink></li>
            <li><NavLink to="/faculty-timetable">Teaching Schedule</NavLink></li>
            <li><NavLink to="/upload-notes">Upload Notes</NavLink></li>
            <li><NavLink to="/notice-board">Notice Board</NavLink></li>
            <li><NavLink to="/faculty-leave">Leave Request</NavLink></li>
            <li><NavLink to="/payroll">My Payroll</NavLink></li>
          </>
        )}
        <li><NavLink to="/results">{userRole === 'student' ? 'End Semester Results' : 'Results'}</NavLink></li>
        {userRole === 'student' && (
          <>
            <li><NavLink to="/internal-marks">Internal Marks</NavLink></li>
            <li><NavLink to="/time-table">Time Table</NavLink></li>
            <li><NavLink to="/lesson-notes">Lesson Notes</NavLink></li>
            <li><NavLink to="/library">Library</NavLink></li>
            <li><NavLink to="/leave-request">Leave Request</NavLink></li>
            <li><NavLink to="/fee-details">Fee Details</NavLink></li>
          </>
        )}
      </ul>
    </div>
  );
};

export default Sidebar;
