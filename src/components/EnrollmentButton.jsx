function EnrollmentButton({ onEnroll }) {
  function handleClick(event) {
    console.log(event.type);
    console.log(event.currentTarget.textContent);
    onEnroll();
  }
  return (
    <button type="button" onClick={handleClick}>
      Enroll Now
    </button>
  );
}

export default EnrollmentButton;