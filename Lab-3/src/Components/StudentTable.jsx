import StudentRow from "./StudentRow";

function StudentTable({ students, updateScore }) {
  return (
    <div>
      {/* SECTION TITLE */}
      <div style={{ marginTop: "30px", marginBottom: "10px", color: "#0ff" }}>
        <span style={{ letterSpacing: "2px", fontSize: "12px" }}>
          STUDENT RECORDS
        </span>
        <span style={{ float: "right", fontSize: "12px" }}>
          {students.length} entries
        </span>
      </div>

      {/* TABLE */}
      <table>
        <thead>
          <tr>
            <th>NAME</th>
            <th>SCORE</th>
            <th>STATUS</th>
            <th>UPDATE</th>
          </tr>
        </thead>

        <tbody>
          {students.map((student) => (
            <StudentRow
              key={student.id}
              student={student}
              updateScore={updateScore}
            />
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default StudentTable;