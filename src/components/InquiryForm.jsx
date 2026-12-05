function InquiryForm() {
  function handleSubmit(event) {
    event.preventDefault();

    const formData = new FormData(event.currentTarget);

    const studentName = formData.get("studentName");

    const studentEmail = formData.get("email");

    const selectedCourse = formData.get("course");

    console.log(`
      Name: ${studentName}
      Email: ${studentEmail}
      Course: ${selectedCourse}
      `);
  }

  return(
    <section>
      <h2>Course Inquiry Form</h2>
    
    <form onSubmit={handleSubmit}>
      
      <input type="text" name="studentName" placeholder="Enter your name..." />

      <input type="email" name="email" placeholder="Enter your email..." />

      <label htmlFor="course">Choose a course:</label>
      <select id="course" name="course">
        <option>Mathematics</option>
        <option>Science</option>
        <option>English</option>
      </select>

      <button type="submit">Submit Inquiry</button>

    </form>

    </section>
  )
}

export default InquiryForm;