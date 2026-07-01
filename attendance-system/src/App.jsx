import { useMemo, useState } from 'react';

const initialStudents = [
  { id: 1, name: 'Ava Patel', className: 'Grade 10', status: 'Present', attendance: 95 },
  { id: 2, name: 'Noah Kim', className: 'Grade 10', status: 'Late', attendance: 88 },
  { id: 3, name: 'Mia Chen', className: 'Grade 11', status: 'Absent', attendance: 79 },
  { id: 4, name: 'Liam Ortiz', className: 'Grade 11', status: 'Present', attendance: 97 }
];

function App() {
  const [students, setStudents] = useState(initialStudents);
  const [selectedClass, setSelectedClass] = useState('All');
  const [search, setSearch] = useState('');

  const filteredStudents = useMemo(() => {
    return students.filter((student) => {
      const matchesClass = selectedClass === 'All' || student.className === selectedClass;
      const matchesSearch = student.name.toLowerCase().includes(search.toLowerCase());
      return matchesClass && matchesSearch;
    });
  }, [students, selectedClass, search]);

  const updateStatus = (id, status) => {
    setStudents((current) =>
      current.map((student) => (student.id === id ? { ...student, status } : student))
    );
  };

  const averageAttendance = Math.round(
    students.reduce((sum, student) => sum + student.attendance, 0) / students.length
  );

  return (
    <div className="app-shell">
      <header className="hero">
        <div>
          <p className="eyebrow">School Operations</p>
          <h1>Student Attendance Management System</h1>
          <p className="subtitle">
            A clean, responsive MVP for admins and students to monitor attendance efficiently.
          </p>
        </div>
        <div className="hero-card">
          <h2>Today’s Overview</h2>
          <div className="metrics">
            <div>
              <strong>{students.length}</strong>
              <span>Students</span>
            </div>
            <div>
              <strong>{averageAttendance}%</strong>
              <span>Avg Attendance</span>
            </div>
            <div>
              <strong>{students.filter((s) => s.status === 'Present').length}</strong>
              <span>Present</span>
            </div>
          </div>
        </div>
      </header>

      <main className="content-grid">
        <section className="panel">
          <div className="panel-header">
            <h3>Attendance Board</h3>
            <div className="filters">
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search student"
              />
              <select value={selectedClass} onChange={(e) => setSelectedClass(e.target.value)}>
                <option value="All">All Classes</option>
                <option value="Grade 10">Grade 10</option>
                <option value="Grade 11">Grade 11</option>
              </select>
            </div>
          </div>

          <div className="table-wrap">
            <table>
              <thead>
                <tr>
                  <th>Student</th>
                  <th>Class</th>
                  <th>Attendance</th>
                  <th>Status</th>
                </tr>
              </thead>
              <tbody>
                {filteredStudents.map((student) => (
                  <tr key={student.id}>
                    <td>{student.name}</td>
                    <td>{student.className}</td>
                    <td>{student.attendance}%</td>
                    <td>
                      <select value={student.status} onChange={(e) => updateStatus(student.id, e.target.value)}>
                        <option value="Present">Present</option>
                        <option value="Absent">Absent</option>
                        <option value="Late">Late</option>
                        <option value="Half Day">Half Day</option>
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <aside className="panel side-panel">
          <h3>Key Features</h3>
          <ul>
            <li>Admin login and secure attendance marking</li>
            <li>Historical edits with audit trail</li>
            <li>Attendance summaries, calendar, and reports</li>
            <li>Export to PDF, Excel, and CSV</li>
          </ul>
        </aside>
      </main>
    </div>
  );
}

export default App;
