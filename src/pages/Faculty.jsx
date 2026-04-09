import React, { useState, useEffect } from 'react';
import { api } from '../services/api';
import FacultyTable from '../components/FacultyTable';

const Faculty = () => {
  const [faculty, setFaculty] = useState([]);
  const [form, setForm] = useState({ name: '', department: '', subject: '' });
  const userRole = localStorage.getItem('userRole');

  useEffect(() => { fetchFaculty(); }, []);

  const fetchFaculty = async () => {
    const { data } = await api.get('/faculty');
    setFaculty(data);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    await api.post('/faculty', form);
    setForm({ name: '', department: '', subject: '' });
    fetchFaculty();
  };

  const handleDelete = async (id) => {
    await api.delete(`/faculty/${id}`);
    fetchFaculty();
  };

  return (
    <div>
      <h1>{userRole === 'student' ? 'Course Faculty' : 'Faculty Directory'}</h1>
      {userRole !== 'student' && (
      <form className="inline-form" onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Name</label>
          <input type="text" value={form.name} onChange={e => setForm({...form, name: e.target.value})} required/>
        </div>
        <div className="form-group">
          <label>Department</label>
          <input type="text" value={form.department} onChange={e => setForm({...form, department: e.target.value})} required/>
        </div>
        <div className="form-group">
          <label>Subject</label>
          <input type="text" value={form.subject} onChange={e => setForm({...form, subject: e.target.value})} required/>
        </div>
        <button type="submit">Add Faculty</button>
      </form>
      )}

      {/* Inga dhaan table component-a props oda vechirukom */}
      <FacultyTable 
        faculty={faculty} 
        handleDelete={handleDelete} 
        userRole={userRole} 
      />

    </div>
  );
};

export default Faculty;