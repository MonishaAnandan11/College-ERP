import React, { useState, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import '../styles/form.css';

const Login = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [role, setRole] = useState('student');
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();

    const personalDomains = ['@gmail.com', '@yahoo.com', '@hotmail.com', '@outlook.com', '@icloud.com'];
    if (personalDomains.some(domain => username.toLowerCase().includes(domain))) {
      setError('Personal mail IDs are not allowed. Please use your college mail ID.');
      return;
    }

    if (role === 'student') {
      const studentIdRegex = /^(\d{2}|\d{4})[a-zA-Z]+\d+(@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,})?$/;
      if (!studentIdRegex.test(username)) {
        setError('Login requires a valid college ID (e.g., 24bcs229).');
        return;
      }
    }

    if (role === 'faculty') {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(username)) {
        setError('Faculty login requires a valid college email address (e.g., name@college.edu).');
        return;
      }
    }

    if (login(username, password, role)) {
      navigate('/');
    } else {
      setError('Invalid Credentials');
    }
  };

  return (
    <div className="login-container">
      <form className="login-form" onSubmit={handleLogin}>
        <div className="login-tabs">
          <button 
            type="button" 
            className={`tab-btn ${role === 'student' ? 'active' : ''}`}
            onClick={() => setRole('student')}
          >
            Student
          </button>
          <button 
            type="button" 
            className={`tab-btn ${role === 'faculty' ? 'active' : ''}`}
            onClick={() => setRole('faculty')}
          >
            Faculty
          </button>
        </div>
        <h2>{role === 'student' ? 'Student' : 'Faculty'} Login</h2>
        {error && <p className="error">{error}</p>}
        <div className="form-group">
          <label>Username</label>
          <input type="text" value={username} onChange={e => setUsername(e.target.value)} required />
        </div>
        <div className="form-group">
          <label>Password</label>
          <input type="password" value={password} onChange={e => setPassword(e.target.value)} required />
        </div>
        <button type="submit">Login</button>
      </form>
    </div>
  );
};

export default Login;
