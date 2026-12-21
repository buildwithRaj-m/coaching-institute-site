function WhyChooseUsSection() {
  const reasons = [
    {
      id: "concept-learning",
      title: "Concept-Based Learning",
      description: "Build a strong academic foundation through clear explanations and better conceptual understanding."
    },
    {
      id: "structured-preparation",
      title: "Structured Preparation",
      description: "Follow an organized preparation plan designed around examination goals and learning progress."
    },
    {
      id: "regular-assessment",
      title: "Regular Practice and Assessment",
      description: "Strengthen your preparation through consistent practice and regular performance assessment."
    },
    {
      id: "student-guidance",
      title: "Student Guidance",
      description: "Get guidance and support throughout your competitive examination preparation."
    }
  ];

  return (
    <section
      id="why-choose-us"
      className="page-section why-choose-us-section"
      aria-labelledby="why-choose-us-heading"
    >

      <div className="container">

      <h2 id="why-choose-us-heading">
        Why Choose Bright Future Coaching?
      </h2>

      <p>
        A focused learning approach to help students
        prepare with clarity and confidence.
      </p>

      <div className="reasons-list">

        {reasons.map((reason) => (
          <article key={reason.id}>

            <h3>{reason.title}</h3>

            <p>{reason.description}</p>
          </article>
        ))}
        
      </div>

      </div>

    </section>
  );
}

export default WhyChooseUsSection;