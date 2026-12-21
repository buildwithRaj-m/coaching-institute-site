const institutePhoneNumber = "";
const instituteWhatsAppNumber = "";
const instituteEmailAddress = "";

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
          <p>
            {institutePhoneNumber ? (
              <a href={`tel:${institutePhoneNumber}`}>
                {institutePhoneNumber}
              </a>
            ) : (
              "[Institute phone number -- add real client details]"
            )}
          </p>
          <p>For admission-related enquiries.</p>
        </article>

        <article>
          <h3>WhatsApp</h3>
          <p>
            {instituteWhatsAppNumber ? (
              <a
              href={`https://wa.me/${instituteWhatsAppNumber}`}
              target="_blank"
              rel="noopener noreferrer"
              >
                {instituteWhatsAppNumber}
              </a>
            ) : (
              "[Institute WhatsApp number - add real client details]"
            )}
          </p>
          <p>For basic course information.</p>
        </article>

        <article>
          <h3>Email Us</h3>
          <p>{instituteEmailAddress ? (
            <a href={`mailto:${instituteEmailAddress}`}>
              {instituteEmailAddress}
            </a>
          ) : (
            "[Institute email address - add real client details]"
          )}</p>
          <p>For general questions and enquiries.</p>
        </article>

      </div>

      </div>

    </section>
  );
}

export default InstituteContactSection;