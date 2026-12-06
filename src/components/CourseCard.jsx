function CourseCard({
  courseName,
  duration,
  level= "Beginner"
}) {

  function handleEnrollClick() {
    console.log("Enroll button clicked!");
  }

  function handleViewCourse(courseName) {
    console.log("Selected course:", courseName);
  }

  function handleMouseEnter() {
    console.log("Mouse entered course card!");
  }

  function handleMouseLeave() {
    console.log("Mouse left course card!");
  }

  return(
    <article
    onMouseEnter={handleMouseEnter}
    onMouseLeave={handleMouseLeave}
    className="course-card"
    >
      <h3>Course: {courseName}</h3>
      <p>Level: {level}</p>
      <p>Duration: {duration}</p>
      <button type="button" onClick={handleEnrollClick}>Enroll in course</button>

      <button
      type="button"
      onClick={() => handleViewCourse(courseName)}
      >
        View Course
      </button>
    </article>
  )
}

export default CourseCard;