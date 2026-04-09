import React, { useState, useEffect } from 'react';
import { api } from '../services/api';

const Results = () => {
  const [results, setResults] = useState([]);
  const [form, setForm] = useState({ studentName: '', subject: '', marks: '', grade: '' });
  const [editingId, setEditingId] = useState(null);
  const userRole = localStorage.getItem('userRole');
  const userName = localStorage.getItem('userName');

  useEffect(() => { fetchResults(); }, []);

  const fetchResults = async () => {
    const { data } = await api.get('/results');
    setResults(userRole === 'student' ? data.filter(r => r.studentName === userName) : data);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (editingId) {
      await api.put(`/results/${editingId}`, form);
    } else {
      await api.post('/results', form);
    }
    setForm({ studentName: '', subject: '', marks: '', grade: '' });
    setEditingId(null);
    fetchResults();
  };

  const handleEdit = (result) => {
    setForm(result);
    setEditingId(result.id);
  };

  const handleDelete = async (id) => {
    await api.delete(`/results/${id}`);
    fetchResults();
  };

  return (
    <div>
      <h1>{userRole === 'student' ? 'My Results' : 'Exam Results'}</h1>
      {userRole !== 'student' && (
      <form className="inline-form" onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Student Name</label>
          <input type="text" value={form.studentName} onChange={e => setForm({ ...form, studentName: e.target.value })} required />
        </div>
        <div className="form-group">
          <label>Subject</label>
          <input type="text" value={form.subject} onChange={e => setForm({ ...form, subject: e.target.value })} required />
        </div>
        <div className="form-group">
          <label>Marks</label>
          <input type="number" value={form.marks} onChange={e => setForm({ ...form, marks: e.target.value })} required />
        </div>
        <div className="form-group">
          <label>Grade</label>
          <input type="text" value={form.grade} onChange={e => setForm({ ...form, grade: e.target.value })} required />
        </div>
        <button type="submit">{editingId ? 'Update' : 'Add'} Result</button>
      </form>
      )}

      <table className="data-table">
        <thead>
          <tr>
            <th>Student Name</th>
            <th>Subject</th>
            <th>Marks</th>
            <th>Grade</th>
            {userRole !== 'student' && <th>Actions</th>}
          </tr>
        </thead>
        <tbody>
          {results.map(r => (
            <tr key={r.id}>
              <td>{r.studentName}</td>
              <td>{r.subject}</td>
              <td>{r.marks}</td>
              <td>{r.grade}</td>
              {userRole !== 'student' && (
              <td className="action-btns">
                <button onClick={() => handleEdit(r)}>Edit</button>
                <button className="btn-danger" onClick={() => handleDelete(r.id)}>Delete</button>
              </td>
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Results;
