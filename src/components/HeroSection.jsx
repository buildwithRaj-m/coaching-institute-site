function HeroSection({ content }) {
  return (
    <section 
    id="home" 
    className="page-section hero-section"
    aria-labelledby="hero-heading"
    >

      <div className="hero-content container">

        <h1 id="hero-heading">
          {content.heading}
        </h1>

        <p>
          {content.intro}
        </p>

        <p>
          {content.description}
        </p>

        <div className="hero-actions">
          
          <a 
          className="button button--primary"
          href="#courses">
            {content.exploreCourses}
          </a>

          <a 
          className="button button--secondary"
          href="#contact">
            {content.talkToCounsellor}
          </a>

        </div>

      </div>

    </section>
  );
}

export default HeroSection;