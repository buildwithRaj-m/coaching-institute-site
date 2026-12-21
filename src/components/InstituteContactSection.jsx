function InstituteContactSection() {
  return (
    <section 
    id="contact"
    className="page-section contact-section"
    aria-labelledby="contact-heading"
    >

      <div className="container">

      <h2 id="contact-heading">
        Get in Touch With Us
      </h2>

      <p>
        Have questions about our courses or preparation programs?
        Contact our team for guidance and information.
      </p>

      <div className="contact-details">

        <article>
          <h3>Call Us</h3>
          <p>[Institute phone number]</p>
          <p>For admission-related enquiries.</p>
        </article>

        <article>
          <h3>WhatsApp</h3>
          <p>[Institute WhatsApp number]</p>
          <p>For basic course information.</p>
        </article>

        <article>
          <h3>Email Us</h3>
          <p>[Institute email address]</p>
          <p>For general questions and enquiries.</p>
        </article>

      </div>

      </div>

    </section>
  );
}

export default InstituteContactSection;