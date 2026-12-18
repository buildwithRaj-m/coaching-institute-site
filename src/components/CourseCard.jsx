function CourseCard({ course }) {
  return (
    <article className="course-card">

      <p className="course-card__category">
        {course.category}
      </p>

      <h3>
        {course.title}
      </h3>

      <p>
        {course.description}
      </p>

      <p>
        Target: {course.target}
      </p>

      <p>
        Duration: {course.duration}
      </p>

      <a href="#contact">
        Enquire About This Course
      </a>

    </article>
  )
}

export default CourseCard;