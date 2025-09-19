import React, { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";

function StudentForm({ students, setStudents }) {
  const { id } = useParams();
  const editing = id !== undefined;
  const navigate = useNavigate();

  const [name, setName] = useState(editing ? students[id].name : "");
  const [className, setClassName] = useState(editing ? students[id].class : "");

  const handleSubmit = (e) => {
    e.preventDefault();
    let updated = [...students];
    if (editing) {
      updated[id] = { name, class: className };
    } else {
      updated.push({ name, class: className });
    }
    setStudents(updated);
    navigate("/students");
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>{editing ? "Edit Student" : "Add Student"}</h2>
      <input
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Name"
        required
      />
      <input
        value={className}
        onChange={(e) => setClassName(e.target.value)}
        placeholder="Class"
        required
      />
      <button type="submit">Save</button>
    </form>
  );
}

export default StudentForm;
