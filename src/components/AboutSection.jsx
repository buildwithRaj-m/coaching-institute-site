function AboutSection({ content }) {
  return (
    <section 
    id="about"
    className="page-section about-section"
    aria-labelledby="about-heading"
    >

      <div className="container">

      <h2 id="about-heading">
        {content.heading}
      </h2>

      {content.paragraphs.map((paragraph, index) => (
        <p key={index}>
          {paragraph}
        </p>
      ))}

      <h3>{content.approachHeading}</h3>

      <ul>
        {content.approachPoints.map((point, index) => (
          <li key={index}>
            {point}
          </li>
        ))}
      </ul>

      </div>

    </section>
  );
}

export default AboutSection;