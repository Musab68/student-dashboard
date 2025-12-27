export default function StudentItem({ student, onDelete }) {
  const isPassed = student.grade >= 60;

  return (
    <li className={`student-item ${isPassed ? 'student-pass' : 'student-fail'}`}>
      <span className="student-name">{student.name}</span>
      <span className="student-grade">
        {student.grade} 
        <span className="student-status">
          ({isPassed ? 'Pass' : 'Fail'})
        </span>
      </span>
      <button className="delete-btn" onClick={() => onDelete(student.id)}>
        Delete
      </button>
    </li>
  );
}