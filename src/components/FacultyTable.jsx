import React from 'react';

const FacultyTable = ({ faculty, handleDelete, userRole }) => {
  return (
    <table className="data-table">
      <thead>
        <tr>
          <th>Name</th>
          <th>Department</th>
          <th>Subject</th>
          {/* Admin/Faculty-ku mattum dhaan actions kaatanum */}
          {userRole !== 'student' && <th>Actions</th>}
        </tr>
      </thead>
      <tbody>
        {faculty.map(f => (
          <tr key={f.id}>
            <td>{f.name}</td>
            <td>{f.department}</td>
            <td>{f.subject}</td>
            {userRole !== 'student' && (
              <td className="action-btns">
                <button className="btn-danger" onClick={() => handleDelete(f.id)}>
                  Delete
                </button>
              </td>
            )}
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export default FacultyTable;