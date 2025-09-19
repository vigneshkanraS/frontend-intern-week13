import React, { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

function TeacherForm({ teachers, setTeachers }) {
  const { id } = useParams();
  const editing = id !== undefined;
  const navigate = useNavigate();

  const [name, setName] = useState(editing ? teachers[id].name : "");
  const [subject, setSubject] = useState(editing ? teachers[id].subject : "");

  const handleSubmit = (e) => {
    e.preventDefault();
    let updated = [...teachers];
    if (editing) {
      updated[id] = { name, subject };
    } else {
      updated.push({ name, subject });
    }
    setTeachers(updated);
    navigate("/teachers");
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>{editing ? "Edit Teacher" : "Add Teacher"}</h2>
      <input
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Name"
        required
      />
      <input
        value={subject}
        onChange={(e) => setSubject(e.target.value)}
        placeholder="Subject"
        required
      />
      <button type="submit">Save</button>
    </form>
  );
}

export default TeacherForm;
