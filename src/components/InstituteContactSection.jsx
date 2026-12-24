const institutePhoneNumber = "+91 XXXXX XXXXX";
const instituteWhatsAppNumber = "Demo contact only";
const instituteEmailAddress = "hello@brightfuture.example";

function InstituteContactSection({ content }) {
  return (
    <section
      id="contact"
      className="page-section contact-section"
      aria-labelledby="contact-heading"
    >

      <div className="container">

        <h2 id="contact-heading">
          {content.heading}
        </h2>

        <p>
          {content.intro}
        </p>

        <div className="contact-details">

          <article>

            <h3>{content.callTitle}</h3>

            <p>
              {institutePhoneNumber ? (
                <a href={`tel:${institutePhoneNumber}`}>
                  {institutePhoneNumber}
                </a>
              ) : (
                content.phonePlaceholder
              )}
            </p>

            <p>{content.phoneDescription}</p>

          </article>

          <article>

            <h3>{content.whatsappTitle}</h3>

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
                content.whatsappPlaceholder
              )}
            </p>

            <p>{content.whatsappDescription}</p>

          </article>

          <article>

            <h3>{content.emailTitle}</h3>

            <p>
              {instituteEmailAddress ? (
                <a href={`mailto:${instituteEmailAddress}`}>
                  {instituteEmailAddress}
                </a>
              ) : (
                content.emailPlaceholder
              )}
            </p>

            <p>{content.emailDescription}</p>

          </article>

        </div>

      </div>

    </section>
  );
}

export default InstituteContactSection;