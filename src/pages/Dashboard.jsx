import React, { useEffect, useState } from 'react';
import { api } from '../services/api';
import { PieChart, Pie, Cell, Tooltip, Legend, BarChart, Bar, XAxis, YAxis, CartesianGrid, AreaChart, Area, ResponsiveContainer } from 'recharts';

const Dashboard = () => {
  const [stats, setStats] = useState({ students: 0, faculty: 0, attendance: 0, results: 0 });
  const userRole = localStorage.getItem('userRole');
  const userName = localStorage.getItem('userName') || 'Student';

  useEffect(() => {
    if (userRole === 'student') return;
    const fetchStats = async () => {
      try {
        const [studentsRes, facultyRes, resultsRes] = await Promise.all([
          api.get('/students'),
          api.get('/faculty'),
          api.get('/results')
        ]);
        setStats({
          students: studentsRes.data.length,
          faculty: facultyRes.data.length,
          attendance: 85, // Mocked overall percentage
          results: resultsRes.data.length
        });
      } catch (error) {
        console.error("Error fetching stats", error);
      }
    };
    fetchStats();
  }, []);

  if (userRole === 'student') {
    return (
      <div>
        <h1>Welcome, {userName}</h1>
        <div className="profile-card">
          <div className="profile-header">
            <div className="profile-avatar">
              {userName ? userName.charAt(0).toUpperCase() : 'S'}
            </div>
            <div>
              <h2>{userName}</h2>
              <p>Student ID: STU-2023-{Math.floor(Math.random() * 9000) + 1000}</p>
            </div>
          </div>
          <div className="profile-details">
            <div className="detail-item"><strong>Roll No:</strong> CSE-{Math.floor(Math.random() * 90) + 10}</div>
            <div className="detail-item"><strong>Course:</strong> B.Tech (Computer Science)</div>
            <div className="detail-item"><strong>Class:</strong> 3rd Year - Section A</div>
            <div className="detail-item"><strong>Application Number:</strong> APP100{Math.floor(Math.random() * 900) + 100}</div>
            <div className="detail-item"><strong>Date of Birth:</strong> 15-Aug-2003</div>
            <div className="detail-item"><strong>Gender:</strong> Male</div>
            <div className="detail-item"><strong>Blood Group:</strong> O+</div>
            <div className="detail-item"><strong>Phone Number:</strong> +1 (555) 123-{Math.floor(Math.random() * 9000) + 1000}</div>
          </div>
        </div>

        <h2 style={{marginTop: '30px', color: '#2c3e50'}}>My Performance Analytics</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '20px', marginTop: '15px' }}>
          <div className="card" style={{display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
            <h3>GPA Trend (Last Semesters)</h3>
            <div style={{ width: '100%', height: 250, marginTop: '15px' }}>
              <ResponsiveContainer>
                <BarChart data={[ { name: 'Sem 1', gpa: 3.2 }, { name: 'Sem 2', gpa: 3.6 }, { name: 'Sem 3', gpa: 3.8 } ]}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" />
                  <YAxis domain={[0, 4]} />
                  <Tooltip cursor={{fill: 'rgba(0,0,0,0.1)'}} />
                  <Bar dataKey="gpa" fill="#3498db" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>
          <div className="card" style={{display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
            <h3>Attendance Overview</h3>
            <div style={{ width: '100%', height: 250, marginTop: '15px' }}>
              <ResponsiveContainer>
                <PieChart>
                  <Pie data={[ { name: 'Present', value: 85, color: '#2ecc71' }, { name: 'Absent', value: 15, color: '#e74c3c' } ]} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={80} label>
                    { [ { color: '#2ecc71' }, { color: '#e74c3c' } ].map((entry, index) => <Cell key={`cell-${index}`} fill={entry.color} />) }
                  </Pie>
                  <Tooltip />
                  <Legend />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

      </div>
    );
  }

  return (
    <div>
      <h1>Welcome, Prof. {userName}</h1>
      <div className="profile-card">
        <div className="profile-header" style={{backgroundColor: '#8e44ad'}}>
          <div className="profile-avatar" style={{backgroundColor: '#9b59b6'}}>
            {userName ? userName.charAt(0).toUpperCase() : 'F'}
          </div>
          <div>
            <h2>{userName}</h2>
            <p>Employee ID: FAC-2015-{Math.floor(Math.random() * 900) + 100}</p>
          </div>
        </div>
        <div className="profile-details">
          <div className="detail-item" style={{borderLeftColor: '#9b59b6'}}><strong>Department:</strong> Computer Science</div>
          <div className="detail-item" style={{borderLeftColor: '#9b59b6'}}><strong>Subject:</strong> Full Stack Development</div>
          <div className="detail-item" style={{borderLeftColor: '#9b59b6'}}><strong>Date of Joining:</strong> 12-Jun-2018</div>
          <div className="detail-item" style={{borderLeftColor: '#9b59b6'}}><strong>Email Address:</strong> {userName.toLowerCase().replace(' ', '.')}@ecampus.edu</div>
          <div className="detail-item" style={{borderLeftColor: '#9b59b6'}}><strong>Phone Number:</strong> +1 (555) 987-{Math.floor(Math.random() * 9000) + 1000}</div>
          <div className="detail-item" style={{borderLeftColor: '#9b59b6'}}><strong>Office Cabin:</strong> Computing Block, Room 402</div>
        </div>
      </div>
      
      <h2 style={{marginTop: '30px', color: '#2c3e50'}}>Department Overview</h2>
      <div className="dashboard-cards">
        <div className="card">
          <h3>My Enrolled Students</h3>
          <p>{stats.students}</p>
        </div>
        <div className="card">
          <h3>Department Faculty</h3>
          <p>{stats.faculty}</p>
        </div>
        <div className="card">
          <h3>Avg Class Attendance</h3>
          <p>{stats.attendance}%</p>
        </div>
        <div className="card">
          <h3>Results Published</h3>
          <p>{stats.results}</p>
        </div>
      </div>

      <h2 style={{marginTop: '30px', color: '#2c3e50'}}>Class Attendance Trend</h2>
      <div className="card" style={{marginTop: '15px', height: '300px', width: '100%'}}>
        <ResponsiveContainer>
          <AreaChart data={[ { month: 'Jan', attendance: 82 }, { month: 'Feb', attendance: 85 }, { month: 'Mar', attendance: 88 }, { month: 'Apr', attendance: 92 }, { month: 'May', attendance: 89 } ]}>
            <CartesianGrid strokeDasharray="3 3" />
            <XAxis dataKey="month" />
            <YAxis domain={[0, 100]} />
            <Tooltip />
            <Area type="monotone" dataKey="attendance" stroke="#8e44ad" fill="#8e44ad" fillOpacity={0.3} />
          </AreaChart>
        </ResponsiveContainer>
      </div>

    </div>
  );
};

export default Dashboard;
