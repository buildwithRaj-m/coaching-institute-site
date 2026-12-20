function HeroSection() {
  return (
    <section 
    id="home" 
    className="page-section hero-section"
    aria-labelledby="hero-heading"
    >

      <div className="hero-content container">

        <h1 id="hero-heading">
          Prepare Today. Lead Tomorrow.
        </h1>

        <p>
          Expert guidance and structured preparation
          for competitive examinations.
        </p>

        <p>
          Build your foundation, strengthen your concepts
          and prepare confidently for your future.
        </p>

        <div className="hero-actions">
          
          <a 
          className="button button--primary"
          href="#courses">
            Explore JEE Courses
          </a>

          <a 
          className="button button--secondary"
          href="#contact">
            Talk to a Counsellor
          </a>

        </div>

      </div>

    </section>
  );
}

export default HeroSection;