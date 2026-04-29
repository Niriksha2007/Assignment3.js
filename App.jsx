import React, { useState } from "react";
import "./App.css";

function App() {
  const [students, setStudents] = useState([
    { id: 1, name: "Aman", score: 50 },
    { id: 2, name: "Riya", score: 30 },
  ]);

  const updateScore = (id, newScore) => {
    setStudents(
      students.map((s) =>
        s.id === id ? { ...s, score: newScore } : s
      )
    );
  };

  const addStudent = (name, score) => {
    if (!name || score === "") return;

    const newStudent = {
      id: Date.now(),
      name,
      score: Number(score),
    };

    setStudents([...students, newStudent]);
  };

  return (
    <div className="container">
      <h1>Student Scoreboard</h1>

      <AddStudentForm addStudent={addStudent} />

      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Score</th>
            <th>Status</th>
          </tr>
        </thead>

        <tbody>
          {students.map((student) => (
            <tr key={student.id}>
              <td>{student.name}</td>

              <td>
                <input
                  type="number"
                  value={student.score}
                  onChange={(e) =>
                    updateScore(student.id, Number(e.target.value))
                  }
                />
              </td>

              <td
                className={
                  student.score >= 40 ? "pass" : "fail"
                }
              >
                {student.score >= 40 ? "Pass" : "Fail"}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function AddStudentForm({ addStudent }) {
  const [name, setName] = useState("");
  const [score, setScore] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    addStudent(name, score);
    setName("");
    setScore("");
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Student Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <input
        type="number"
        placeholder="Score"
        value={score}
        onChange={(e) => setScore(e.target.value)}
      />

      <button type="submit">Add</button>
    </form>
  );
}

export default App;