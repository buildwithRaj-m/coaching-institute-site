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
    </section>
  )
}

export default CourseListManager;