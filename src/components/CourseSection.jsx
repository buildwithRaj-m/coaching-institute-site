function CourseSection({ courseCount}) {
  return (
    <section>
      <h2>Our Courses</h2>
      <ul>
        <li>Mathematics</li>
        <li>Science</li>
        <li>English</li>
      </ul>

      <p>Courses available: {courseCount}.</p>
    </section>
  )
}

export default CourseSection;