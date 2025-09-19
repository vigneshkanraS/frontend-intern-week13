import React, { useState, useEffect } from "react";
import { Routes, Route, Link } from "react-router-dom";

import Dashboard from "./components/Dashboard";
import StudentList from "./components/StudentList";
import StudentForm from "./components/StudentForm";
import TeacherList from "./components/TeacherList";
import TeacherForm from "./components/TeacherForm";

function App() {
  const [students, setStudents] = useState(() => {
    return JSON.parse(localStorage.getItem("students")) || [];
  });

  const [teachers, setTeachers] = useState(() => {
    return JSON.parse(localStorage.getItem("teachers")) || [];
  });

  useEffect(() => {
    localStorage.setItem("students", JSON.stringify(students));
  }, [students]);

  useEffect(() => {
    localStorage.setItem("teachers", JSON.stringify(teachers));
  }, [teachers]);

  const deleteStudent = (index) => {
    const updated = [...students];
    updated.splice(index, 1);
    setStudents(updated);
  };

  const deleteTeacher = (index) => {
    const updated = [...teachers];
    updated.splice(index, 1);
    setTeachers(updated);
  };

  return (
    <div>
      <nav>
        <Link to="/">🏠 Dashboard</Link> |{" "}
        <Link to="/students">🎓 Students</Link> |{" "}
        <Link to="/teachers">👩‍🏫 Teachers</Link>
      </nav>

      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route
          path="/students"
          element={<StudentList students={students} deleteStudent={deleteStudent} />}
        />
        <Route
          path="/students/add"
          element={<StudentForm students={students} setStudents={setStudents} />}
        />
        <Route
          path="/students/edit/:id"
          element={<StudentForm students={students} setStudents={setStudents} />}
        />
        <Route
          path="/teachers"
          element={<TeacherList teachers={teachers} deleteTeacher={deleteTeacher} />}
        />
        <Route
          path="/teachers/add"
          element={<TeacherForm teachers={teachers} setTeachers={setTeachers} />}
        />
        <Route
          path="/teachers/edit/:id"
          element={<TeacherForm teachers={teachers} setTeachers={setTeachers} />}
        />
      </Routes>
    </div>
  );
}

export default App;
