import { useState, useEffect } from "react";

function CourseObjectManager() {

  const [courses, setCourses] = useState([
    {
      id: 1,
      name: "Mathematics",
      level: "Beginner"
    },
    {
      id: 2,
      name: "Science",
      level: "Beginner"
    },
    {
      id: 3,
      name: "English",
      level: "Intermediate"
    }
  ]);

  useEffect(() => {
    const previousTitle = document.title;

    document.title = `Courses: ${courses.length}`;

    return () => {
      document.title = previousTitle;
    };

  }, [courses.length]);

  const totalCourses = courses.length;

  const advancedCourses = courses.filter(
    course => course.level === "Advanced"
  ).length;

  const beginnerCourses = courses.filter(
    course => course.level === "Beginner"
  ).length;

  function handleUpgradeCourse(courseId) {
    setCourses(prevCourses => (
      prevCourses.map(course => (
        course.id === courseId
        ? {...course, level: "Advanced"}
        : course
      ))
    ))
  }

  function handleAddCourse() {
    const newCourse = {
      id: crypto.randomUUID(),
      name: "Biology",
      level: "Beginner"
    };

    setCourses(prevCourses => [
      ...prevCourses,
      newCourse
    ]
    )
  }

  function handleRemoveCourse(courseId) {
    setCourses(prevCourses =>
      prevCourses.filter(course => course.id !== courseId)
    )
  }

  return(                          //here id is unique so key={course.id} not course
    <section>
      <h2>Total Courses: {totalCourses}</h2>
      <h2>Advanced Courses: {advancedCourses}</h2>
      <h2>Beginner Courses: {beginnerCourses}</h2>
      {courses.map(course => (
        <article key={course.id}>                         
          <h2>Subject: {course.name}</h2>
          <p>Level: {course.level}</p>
          <button 
          type="button" 
          onClick={() => handleUpgradeCourse(course.id)}>
            Upgrade Course
          </button>
          <button
          type="button"
          onClick={() => handleRemoveCourse(course.id)}>
            Remove
          </button>
        </article>
      ))}
      <button
      type="button"
      onClick={handleAddCourse}>
        Add Biology
      </button>
    </section>
  )
}

export default CourseObjectManager;