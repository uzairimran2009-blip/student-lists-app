import "./App.css";
import { useState } from "react";

function App() {
  const [students, setStudents] = useState([]);
  const [studentName, setStudentName] = useState("");
  const [studentRollNo, setStudentRollNo] = useState("");
  const [studentCourse, setStudentCourse] = useState("");
  const [studentBatch, setStudentBatch] = useState("");
  const deleteStudent = (id) => {
    const updatedStudents = students.filter((student) => student.id !== id);
    setStudents(updatedStudents);
  };

  return (
    <div className="App">
      <div className="add">
        <h1>Student Lists App</h1>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            let currentDate = new Date();

            let newStudent = {
              id: currentDate.getTime(),
              name: studentName,
              rollNo: studentRollNo,
              course: studentCourse,
              batch: studentBatch,
            };

            setStudents([...students, newStudent]);

            setStudentName("");
            setStudentRollNo("");
            setStudentCourse("");
            setStudentBatch("");
          }}
        >
          <label htmlFor="studentName">
            Student Name:
            <input
              onChange={(e) => setStudentName(e.target.value)}
              id="studentName"
              type="text"
              placeholder="Enter your studentname"
              required
            />
          </label>
          <label htmlFor="studentRollNo">
            Student Roll No:
            <input
              onChange={(e) => setStudentRollNo(e.target.value)}
              type="number"
              id="studentRollNo"
              placeholder="Enter your student roll number"
              required
            />
          </label>
          <label htmlFor="studentCourse">
            Student Course:
            <input
              onChange={(e) => setStudentCourse(e.target.value)}
              type="text"
              id="studentCourse"
              placeholder="Enter your student course"
              required
            />
          </label>
          <label htmlFor="studentBatch">
            Student Batch:
            <input
              onChange={(e) => setStudentBatch(e.target.value)}
              type="number"
              placeholder="Enter your student batch"
              id="studentBatch"
              required
            />
          </label>
          <button type="submit">Submit</button>
        </form>
      </div>

      <div className="student-list">
        {students.map((student) => (
          <div key={student.id} className="student-card">
            <div className="left-side">
              <h1>Name: {student.name}</h1>
              <h3>Course: {student.course}</h3>
              <div className="left-side-bottom">
                <p>Roll No: {student.rollNo}</p>
                <p>Batch: {student.batch}</p>
              </div>
            </div>
            <button
              className="delete-btn"
              onClick={() => deleteStudent(student.id)}
            >
              Delete
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
