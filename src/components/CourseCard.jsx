function CourseCard({
  courseName,
  duration,
  level= "Beginner"
}) {
  function handleCardClick(event) {
    console.log("Event target:", event.target.tagName);
    console.log("Current target:", event.currentTarget.tagName);
  }

  function handleEnrollClick(event) {
    event.stopPropagation();
    console.log("Enroll button clicked!");
  }

  function handleCardCapture() {
    console.log("Course card capture");
  }

  function handleViewCourse(event, courseName) {
    event.stopPropagation();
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
    onClickCapture={handleCardCapture}
    onClick={handleCardClick} 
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
      onClick={(event) => handleViewCourse(event, courseName)}
      >
        View Course
      </button>
    </article>
  )
}

export default CourseCard;