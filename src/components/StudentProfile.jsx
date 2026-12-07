import { useState } from "react";

function StudentProfile() {
  const [student, setStudent] = useState({
    name: "Amit",
    course: "React Development",
    level: "Beginner",
    address: {
      city: "Lucknow",
      state: "Uttar Pradesh",
      country: "India"
    }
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

function handleCityChange() {
  setStudent(prevStudent => ({
    ...prevStudent,
    address: {
      ...prevStudent.address,
      city: "Kanpur"
    }
  }))
}

function handleChangeAddress() {
  setStudent(prevStudent => ({
    ...prevStudent,
    address: {
      ...prevStudent.address,
      city: "Pune",
      state: "Maharashtra"
    }
  }))
}
return (
  <section>
    <h2>Student Detail:</h2>
    <p>Name: {student.name}</p>
    <p>Address: {student.address.city}, {student.address.state}, {student.address.country}.</p>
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

    <button
    type="button"
    onClick={handleCityChange}
    >
      Change City
    </button>

    <button
    type="button"
    onClick={handleChangeAddress}
    >
      Update Address
    </button>
  </section>
)
}

export default StudentProfile;

