import React from "react";
import { Link } from "react-router-dom";

function StudentList({ students, deleteStudent }) {
  return (
    <div>
      <h2>🎓 Students</h2>
      <Link to="/students/add">➕ Add Student</Link>

      {students.length === 0 ? (
        <p>No students added yet.</p>
      ) : (
        <ul>
          {students.map((s, i) => (
            <li key={i}>
              {s.name} - {s.class}
              {" "}
              <Link to={`/students/edit/${i}`}>✏️ Edit</Link>
              {" "}
              <button onClick={() => deleteStudent(i)}>🗑️ Delete</button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default StudentList;
