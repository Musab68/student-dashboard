// src/components/StudentList.jsx
import StudentItem from './StudentItem';

export default function StudentList({ students }) {
  return (
    <ul className="student-list">
      {students.map((student) => (
        <StudentItem key={student.id} student={student} />
      ))}
    </ul>
  );
}