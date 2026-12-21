import TestimonialCard from './TestimonialCard';

function TestimonialsSection() {
  const testimonials = [
    {
      id: "student-demo-1",
      studentName: "Demo Student 1",
      exam: "JEE Preparation",
      quote: "The structured lessons helped me understand difficult concepts more clearly."
    },
    {
      id: "student-demo-2",
      studentName: "Demo Student 2",
      exam: "NEET Preparation",
      quote: "Regular practice helped me develop a more consistent study routine."
    },
    {
      id: "student-demo-3",
      studentName: "Demo Student 3",
      exam: "JEE Preparation",
      quote: "The organized learning approach made my preparation easier to follow."
    }
  ];

  return (
    <section
      id="testimonials"
      className="page-section testimonials-section"
      aria-labelledby="testimonials-heading"
    >

      <div className="container">

      <h2 id="testimonials-heading">
        What Our Students Say
      </h2>

      <p>
        Discover how a structured approach can support
        competitive examination preparation.
      </p>

      <div className="testimonials-list">

        {testimonials.map((testimonial) => (
          <TestimonialCard
            key={testimonial.id}
            testimonial={testimonial}
          />
        ))}

      </div>

      </div>

    </section>
  );
}

export default TestimonialsSection;