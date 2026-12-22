function CourseCard({ 
  course,
  translatedCourse,
  labels,
  categoryLabels

}) {
  return (
    <article className="course-card">

      <p className="course-card__category">
        {categoryLabels[course.category]}
      </p>

      <h3>
        {translatedCourse.title}
      </h3>

      <p>
        {translatedCourse.description}
      </p>

      <p>
        {labels.target}: {translatedCourse.target}
      </p>

      <p>
        {labels.duration}: {translatedCourse.duration}
      </p>

      <a href="#contact">
        {labels.enquire}
      </a>

    </article>
  )
}

export default CourseCard;