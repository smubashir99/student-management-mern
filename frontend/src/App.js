import { useState, useEffect } from "react";

function App() {
  const [students, setStudents] = useState([]);
  const [form, setForm] = useState({
    name: "",
    email: "",
    course: "",
    age: ""
  });

  const fetchStudents = async () => {
    const res = await fetch("http://localhost:5000/students");
    const data = await res.json();
    setStudents(data);
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const addStudent = async () => {
    await fetch("http://localhost:5000/students/add", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form)
    });

    fetchStudents();
  };

  return (
    <div>
      <h1>Student Management System</h1>

      <input name="name" placeholder="Name" onChange={handleChange} />
      <input name="email" placeholder="Email" onChange={handleChange} />
      <input name="course" placeholder="Course" onChange={handleChange} />
      <input name="age" placeholder="Age" onChange={handleChange} />

      <button onClick={addStudent}>Add Student</button>

      <h2>Students List</h2>
      {students.map((s, i) => (
        <div key={i}>
          {s.name} - {s.course}
        </div>
      ))}
    </div>
  );
}

export default App;