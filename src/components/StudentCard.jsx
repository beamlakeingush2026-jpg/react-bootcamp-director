export default function StudentCard({ student }) {
  return (
    <article className="student-card">
      <div className={`student-avatar avatar-${student.color}`} aria-hidden="true">
        {student.initials}
      </div>
      <div className="student-details">
        <div className="student-heading">
          <h3>{student.name}</h3>
          <span className="student-id">{student.id}</span>
        </div>
        <a className="student-email" href={`mailto:${student.email}`}>
          {student.email}
        </a>
        <div className="student-course">
          <span className="course-dot" aria-hidden="true" />
          {student.course}
        </div>
      </div>
      <span className="card-arrow" aria-hidden="true">↗</span>
    </article>
  );
}
