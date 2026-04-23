import { useState } from "react";

function StudentRow({ student, updateScore }) {
  const [temp, setTemp] = useState(student.score);

  const isPass = student.score >= 40;

  return (
    <tr className={isPass ? "pass-row" : "fail-row"}>
      <td>{student.name}</td>

      <td className="score">{student.score}</td>

      <td>
        <span className={`badge ${isPass ? "pass" : "fail"}`}>
          {isPass ? "PASS" : "FAIL"}
        </span>
      </td>

      <td>
        <input
          className="update-input"
          type="number"
          value={temp}
          onChange={(e) => setTemp(e.target.value)}
        />
        <button
          className="save-btn"
          onClick={() => updateScore(student.id, temp)}
        >
          SAVE
        </button>
      </td>
    </tr>
  );
}

export default StudentRow;