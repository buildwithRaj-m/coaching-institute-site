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

  function handleCourseChange(event) {
    console.log("Selected course:", event.target.value);
  }

  function handleFocus(event) {
    console.log(event.target.name, "focused");
  }

  function handleBlur(event) {
    console.log(event.target.name, "lost focus");
  }

  return(
    <section>
      <h2>Course Inquiry Form</h2>
    
    <form onSubmit={handleSubmit}>
      <label htmlFor="studentName">Enter name:</label>
      <input 
      type="text" 
      id="studentName" 
      name="studentName" 
      placeholder="Enter your name..." 
      onFocus={handleFocus}
      onBlur={handleBlur}
      required
      />

      <label htmlFor="studentEmail">Enter email:</label>
      <input 
      type="email" 
      id="studentEmail" 
      name="email" 
      placeholder="Enter your email..." 
      required
      onFocus={handleFocus}
      onBlur={handleBlur}
      />

      <label htmlFor="course">Choose a course:</label>
      <select 
      id="course" 
      name="course"
      defaultValue=""
      required 
      onChange={handleCourseChange}
      >
        <option value="" disabled>Select a course</option>
        <option value="Mathematics">Mathematics</option>
        <option value="Science">Science</option>
        <option value="English">English</option>
      </select>

      <button type="submit">Submit Inquiry</button>

    </form>

    </section>
  )
}

export default InquiryForm;