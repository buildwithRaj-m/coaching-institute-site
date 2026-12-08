import { useState } from "react";

function CourseListManager() {

  const [courses, setCourses] = useState([
    "Mathematics", "Science", "English"
  ])

  function handleAddCourse(courseToAdd) {
    setCourses(prevCourses => {
      if(!prevCourses.includes(courseToAdd)) {
        return [
          ...prevCourses,
          courseToAdd
        ]
      }
      return prevCourses;
    })
  }

  function handleRemoveCourse(courseToRemove) {
    setCourses(prevCourses => 
      prevCourses.filter(course => course !== courseToRemove)
    );
  }

  function handleUpdateCourse() {
    setCourses(prevCourses => (
      prevCourses.map(course => (
        course === "Mathematics"
        ? "Advanced Mathematics"
        : course
      ))
    ))
  }


  return (
    <section>
      <h2>Course List Manager</h2>
      <ul>
      {courses.map( course => (
         <li key={course}>
          {course}
          <button 
          type="button" 
          onClick={() => handleRemoveCourse(course)}
          >
            Remove
          </button>
          </li>
      ))}
      </ul>

      <button type="button" onClick={() => handleAddCourse("Biology")}>Add course</button>
      <button type="button" onClick={handleUpdateCourse}>Update Mathematics</button>
    </section>
  )
}

export default CourseListManager;