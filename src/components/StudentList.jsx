import StudentCard from "./StudentCard.jsx";

export default function StudentList({ students }) {
  if (students.length === 0) {
    return (
      <div className="empty-state" role="status">
        <span className="empty-icon" aria-hidden="true">⌕</span>
        <h3>No students found</h3>
        <p>Try another name or course to find who you’re looking for.</p>
      </div>
    );
  }

  return (
    <div className="student-list">
      {students.map((student) => (
        <StudentCard key={student.id} student={student} />
      ))}
    </div>
  );
}
