import React, { useContext, useState, useEffect } from 'react';
import { AuthContext } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const Navbar = () => {
  const { logout } = useContext(AuthContext);
  const navigate = useNavigate();
  const userRole = localStorage.getItem('userRole');
  const [theme, setTheme] = useState(localStorage.getItem('theme') || 'light');
  const [showNotifications, setShowNotifications] = useState(false);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
  }, [theme]);

  const toggleTheme = () => setTheme(theme === 'light' ? 'dark' : 'light');

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const notifications = [
    "Campus closed tomorrow for maintenance.",
    "Midterm schedules have been published.",
    "Your recent request was updated."
  ];

  return (
    <nav className="navbar" style={{position: 'relative', display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
      <h2>{userRole === 'student' ? 'Student Portal' : 'Faculty Portal'}</h2>
      <div style={{display: 'flex', alignItems: 'center', gap: '20px'}}>
        <button className="theme-toggle" onClick={toggleTheme} title="Toggle Dark Mode" style={{background: 'transparent', fontSize: '20px', border: 'none', cursor: 'pointer', padding: '0'}}>
          {theme === 'light' ? '🌙' : '☀️'}
        </button>
        
        <div style={{position: 'relative', display: 'flex', alignItems: 'center'}}>
          <button onClick={() => setShowNotifications(!showNotifications)} style={{background: 'transparent', fontSize: '20px', border: 'none', position: 'relative', cursor: 'pointer', padding: '0'}}>
            🔔 <span style={{position:'absolute', top:'-8px', right:'-8px', background:'red', color:'white', borderRadius:'50%', fontSize:'11px', padding:'2px 5px', fontWeight: 'bold'}}>{notifications.length}</span>
          </button>
          {showNotifications && (
            <div style={{position: 'absolute', right: '0', top: 'calc(100% + 15px)', background: theme === 'dark' ? '#1e1e1e' : '#fff', border: '1px solid #ccc', borderRadius: '4px', width: '280px', zIndex: 1000, boxShadow: '0 4px 12px rgba(0,0,0,0.15)'}}>
              <div style={{padding: '10px', fontWeight: 'bold', borderBottom: '1px solid #eee', background: theme === 'dark' ? '#333' : '#f8f9fa'}}>Notifications</div>
              {notifications.map((msg, i) => (
                <div key={i} style={{padding: '10px 15px', borderBottom: '1px solid #eee', fontSize: '14px', lineHeight: '1.4', cursor: 'pointer'}}>{msg}</div>
              ))}
            </div>
          )}
        </div>

        <button onClick={handleLogout} className="logout-btn">Logout</button>
      </div>
    </nav>
  );
};

export default Navbar;
