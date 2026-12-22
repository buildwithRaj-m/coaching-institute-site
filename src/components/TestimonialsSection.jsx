import TestimonialCard from './TestimonialCard';

function TestimonialsSection({content}) {

  return (
    <section
      id="testimonials"
      className="page-section testimonials-section"
      aria-labelledby="testimonials-heading"
    >

      <div className="container">

      <h2 id="testimonials-heading">
        {content.heading}
      </h2>

      <p>
        {content.intro}
      </p>

      <div className="testimonials-list">

        {content.items.map((testimonial) => (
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