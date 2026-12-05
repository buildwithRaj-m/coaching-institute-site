function CourseSection({ 
  title = "Our Courses",
  courseCount,
  courses 
}) {
  return (
    <section>
      <h2>{title}</h2>

      <ul>
        {courses.map((course) => {
          return <li key={course}>{course}</li>
        })}
      </ul>

      <p>Courses available: {courseCount}.</p>
    </section>
  )
}

export default CourseSection;