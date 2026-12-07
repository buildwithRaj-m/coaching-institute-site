import { useState } from "react";

function StudentProfile() {
  const [student, setStudent] = useState({
    name: "Amit",
    course: "React Development",
    level: "Beginner"
  })

  function handleNameChange() {
  setStudent(prevStudent => ({
    ...prevStudent,
    name: "Raj"
  }))
}

function handleCourseChange() {
  setStudent(prevStudent => ({
    ...prevStudent,
    course: "Fullstack Development"
  }))
}
 
return (
  <section>
    <h2>Student Detail:</h2>
    <p>Name: {student.name}</p>
    <p>Course: {student.course}</p>
    <p>Level: {student.level}</p>

    <button
    type="button"
    onClick={handleNameChange}
    >
      Change Name
    </button>

    <button
    type="button"
    onClick={handleCourseChange}
    >
      Change Course
    </button>
  </section>
)
}

export default StudentProfile;

