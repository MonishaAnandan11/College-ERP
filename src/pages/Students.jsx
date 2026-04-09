import React, { useState, useEffect } from 'react';
import { api } from '../services/api';
import StudentForm from '../components/StudentForm';
import '../styles/form.css';

const Students = () => {
  const [students, setStudents] = useState([]);
  const [search, setSearch] = useState('');
  const [form, setForm] = useState({ name: '', registerNumber: '', department: '', year: '' });
  const [editingId, setEditingId] = useState(null);

  useEffect(() => { fetchStudents(); }, []);

  const fetchStudents = async () => {
    const { data } = await api.get('/students');
    setStudents(data);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (editingId) {
      await api.put(`/students/${editingId}`, form);
    } else {
      await api.post('/students', form);
    }
    setForm({ name: '', registerNumber: '', department: '', year: '' });
    setEditingId(null);
    fetchStudents();
  };

  const handleEdit = (student) => {
    setForm(student);
    setEditingId(student.id);
  };

  const handleDelete = async (id) => {
    await api.delete(`/students/${id}`);
    fetchStudents();
  };

  const filteredStudents = students.filter(s => s.name.toLowerCase().includes(search.toLowerCase()));

  return (
    <div>
      <div className="page-header">
        <h1>Manage Students</h1>
        <input 
          type="text" 
          placeholder="Search student..." 
          value={search} 
          onChange={(e) => setSearch(e.target.value)} 
          className="search-box"
          style={{ padding: '8px', width: '250px' }}
        />
      </div>

      {/* Inga dhaan namma pudhu component-a props oda pass pandrom */}
      <StudentForm 
        form={form} 
        setForm={setForm} 
        handleSubmit={handleSubmit} 
        editingId={editingId} 
      />

      <table className="data-table">
        <thead>
          <tr>
            <th>Name</th>
            <th>Reg. Number</th>
            <th>Department</th>
            <th>Year</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {filteredStudents.map(student => (
            <tr key={student.id}>
              <td>{student.name}</td>
              <td>{student.registerNumber}</td>
              <td>{student.department}</td>
              <td>{student.year}</td>
              <td className="action-btns">
                <button onClick={() => handleEdit(student)}>Edit</button>
                <button className="btn-danger" onClick={() => handleDelete(student.id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Students;