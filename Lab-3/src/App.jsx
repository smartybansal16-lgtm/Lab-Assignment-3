import { useState } from "react";
import Header from "./Components/Header";
import StudentTable from "./Components/StudentTable";
import AddStudentForm from "./Components/AddStudentForm";

function App() {
  const [students, setStudents] = useState([
    { id: 1, name: "Aman", score: 78 },
    { id: 2, name: "Riya", score: 45 },
    { id: 3, name: "Karan", score: 90 },
    { id: 4, name: "Neha", score: 32 },
  ]);

  // ✅ Update Score
  const updateScore = (id, newScore) => {
    const updatedStudents = students.map((student) =>
      student.id === id
        ? { ...student, score: Number(newScore) }
        : student
    );
    setStudents(updatedStudents);
  };

  // ✅ Add Student
  const addStudent = (name, score) => {
    const newStudent = {
      id: Date.now(),
      name,
      score: Number(score),
    };
    setStudents([...students, newStudent]);
  };

  // ✅ Stats Calculations
  const total = students.length;

  const passed = students.filter(
    (student) => student.score >= 40
  ).length;

  const avg =
    students.length > 0
      ? Math.round(
          students.reduce((sum, student) => sum + student.score, 0) /
            students.length
        )
      : 0;

  return (
    <div className="container">
      {/* HEADER */}
      <Header />

      {/* ADD STUDENT FORM */}
      <AddStudentForm addStudent={addStudent} />

      {/* STATS SECTION */}
      <div className="stats">
        <div className="stat-box">
          <h3>TOTAL</h3>
          <p>{total}</p>
        </div>

        <div className="stat-box">
          <h3>PASSED</h3>
          <p>{passed}</p>
        </div>

        <div className="stat-box">
          <h3>AVG SCORE</h3>
          <p>{avg}</p>
        </div>
      </div>

      {/* STUDENT TABLE */}
      <StudentTable
        students={students}
        updateScore={updateScore}
      />
    </div>
  );
}

export default App;