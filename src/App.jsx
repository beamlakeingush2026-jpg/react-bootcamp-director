import { useState } from "react";
import Header from "./components/Header.jsx";
import SearchBar from "./components/SearchBar.jsx";
import StudentList from "./components/StudentList.jsx";
import { initialStudents } from "./data/students.js";

export default function App() {
  const [students] = useState(initialStudents);
  const [search, setSearch] = useState("");

  const normalizedSearch = search.trim().toLowerCase();
  const filteredStudents = students.filter((student) =>
    `${student.name} ${student.course}`.toLowerCase().includes(normalizedSearch),
  );

  return (
    <>
      <Header />
      <main className="page-shell">
        <section className="directory-intro" aria-labelledby="page-title">
          <div className="eyebrow"><span /> YOUR PEOPLE, YOUR COMMUNITY</div>
          <h1 id="page-title">
            Meet your <span>crew.</span>
          </h1>
          <p className="intro-copy">
            The best things are built together. Get to know the people learning,
            creating, and growing alongside you.
          </p>
          <div className="directory-toolbar">
            <SearchBar value={search} onChange={setSearch} />
            <span className="student-count" aria-live="polite">
              <strong>{filteredStudents.length}</strong>{" "}
              {filteredStudents.length === 1 ? "student" : "students"}
            </span>
          </div>
        </section>

        <section className="directory-results" aria-label="Bootcamp students">
          <div className="section-heading">
            <h2>Bootcamp members</h2>
            <span>REACT BOOTCAMP · COHORT 01</span>
          </div>
          <StudentList students={filteredStudents} />
        </section>
      </main>
      <footer className="site-footer">
        <span>Made for people who make things.</span>
        <span>BUILD TOGETHER <span aria-hidden="true">✳</span></span>
      </footer>
    </>
  );
}
