import React from 'react';

const StudentForm = ({ form, setForm, handleSubmit, editingId }) => {
  return (
    <form className="inline-form" onSubmit={handleSubmit}>
      <div className="form-group">
        <label>Name</label>
        <input 
          type="text" 
          value={form.name} 
          onChange={e => setForm({...form, name: e.target.value})} 
          required
        />
      </div>
      <div className="form-group">
        <label>Register Number</label>
        <input 
          type="text" 
          value={form.registerNumber} 
          onChange={e => setForm({...form, registerNumber: e.target.value})} 
          required
        />
      </div>
      <div className="form-group">
        <label>Department</label>
        <input 
          type="text" 
          value={form.department} 
          onChange={e => setForm({...form, department: e.target.value})} 
          required
        />
      </div>
      <div className="form-group">
        <label>Year</label>
        <input 
          type="text" 
          value={form.year} 
          onChange={e => setForm({...form, year: e.target.value})} 
          required
        />
      </div>
      <button type="submit">{editingId ? 'Update' : 'Add'} Student</button>
    </form>
  );
};

export default StudentForm;