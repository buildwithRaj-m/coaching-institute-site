function CourseCard({
  courseName,
  duration,
  level= "Beginner"
}) {
  return(
    <article className="course-card">
      <h3>Course: {courseName}</h3>
      <p>Level: {level}</p>
      <p>Duration: {duration}</p>
    </article>
  )
}

export default CourseCard;