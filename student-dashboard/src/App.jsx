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
  const [searchTerm, setSearchTerm] = useState(''); // Arama terimi için state
  const [sortBy, setSortBy] = useState('name'); // Sıralama kriteri için state

  const addStudent = (newStudent) => {
    setStudents((prev) => [...prev, newStudent]);
  };

  const deleteStudent = (id) => {
    setStudents(students.filter(s => s.id !== id));
  };

  // Arama ve Sıralama işlemini burada yapıyoruz
  const filteredAndSortedStudents = students
    .filter(s => s.name.toLowerCase().includes(searchTerm.toLowerCase()))
    .sort((a, b) => {
      if (sortBy === 'name') {
        return a.name.localeCompare(b.name);
      } else {
        return b.grade - a.grade; // Nota göre azalan sıralama
      }
    });

  return (
    <div className="app">
      <h1 className="header">Student Dashboard</h1>
      <StudentForm students={students} onAdd={addStudent} />
      
      {/* Kontrol Paneli: Arama ve Sıralama Butonları */}
      <div className="controls">
        <input 
          className="input search" 
          placeholder="Search by name..." 
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        <button 
          className={`filter-btn ${sortBy === 'name' ? 'active' : ''}`}
          onClick={() => setSortBy('name')}
        >
          Sort by Name
        </button>
        <button 
          className={`filter-btn ${sortBy === 'grade' ? 'active' : ''}`}
          onClick={() => setSortBy('grade')}
        >
          Sort by Grade
        </button>
      </div>

      <StudentList students={filteredAndSortedStudents} onDelete={deleteStudent} />
    </div>
  );
}

export default App;