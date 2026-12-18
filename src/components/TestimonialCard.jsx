function TestimonialCard({ testimonial }) {
  return (
    <figure className="testimonial-card">

      <blockquote>
        <p>{testimonial.quote}</p>
      </blockquote>

      <figcaption>

        <strong>{testimonial.studentName}</strong>

        <span>{testimonial.exam}</span>

      </figcaption>
    </figure>
  )
}

export default TestimonialCard;