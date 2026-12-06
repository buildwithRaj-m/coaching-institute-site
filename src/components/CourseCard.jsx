function CourseCard({
  courseName,
  duration,
  level= "Beginner"
}) {
  function handleCardClick() {
    console.log("Course card clicked");
  }

  function handleEnrollClick(event) {
    event.stopPropagation();
    console.log("Enroll button clicked!");
  }
  return(
    <article onClick={handleCardClick} className="course-card">
      <h3>Course: {courseName}</h3>
      <p>Level: {level}</p>
      <p>Duration: {duration}</p>
      <button type="button" onClick={handleEnrollClick}>Enroll in course</button>
    </article>
  )
}

export default CourseCard;