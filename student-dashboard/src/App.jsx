import { useState } from 'react';
import './styles/lab-styles.css';
import StudentList from './components/StudentList';
import StudentForm from './components/StudentForm';

const initialStudents = [
  { id: 1, name: 'Ali', grade: 85 },
  { id: 2, name: 'Siti', grade: 72 },
  { id: 3, name: 'Rahim', grade: 55 },
];

function App() {
  const [students, setStudents] = useState(initialStudents);

  const addStudent = (newStudent) => {
    setStudents((prev) => [...prev, newStudent]);
  };

  return (
    <div className="app">
      <h1 className="header">Student Dashboard</h1>
      <StudentForm students={students} onAdd={addStudent} />
      <div className="controls">Skeleton Controls</div>
      <StudentList students={students} />
    </div>
  );
}

export default App;