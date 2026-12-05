function CourseSection({ 
  title = "Our Courses",
  courseCount,
  courses,
  courseDetails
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

      <h3>Course Details</h3>
      <p>Level: {courseDetails.level}</p>
      <p>Duration: {courseDetails.duration}</p>
      <p>Mode: {courseDetails.mode}</p>
    </section>
  )
}

export default CourseSection;