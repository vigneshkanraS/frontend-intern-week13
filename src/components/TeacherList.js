import React from "react";
import { Link } from "react-router-dom";

function TeacherList({ teachers, deleteTeacher }) {
  return (
    <div>
      <h2>👩‍🏫 Teachers</h2>
      <Link to="/teachers/add">➕ Add Teacher</Link>
      <ul>
        {teachers.map((t, i) => (
          <li key={i}>
            {t.name} - {t.subject}
            <Link to={`/teachers/edit/${i}`}> ✏️ Edit</Link>
            <button onClick={() => deleteTeacher(i)}>🗑️ Delete</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default TeacherList;
