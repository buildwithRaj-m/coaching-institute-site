function WhyChooseUsSection({ content }) {

  return (
    <section
      id="why-choose-us"
      className="page-section why-choose-us-section"
      aria-labelledby="why-choose-us-heading"
    >

      <div className="container">

      <h2 id="why-choose-us-heading">
        {content.heading}
      </h2>

      <p>
        {content.intro}
      </p>

      <div className="reasons-list">

        {content.items.map((reason) => (
          <article key={reason.id}>

            <h3>
              {reason.title}
            </h3>

            <p>
              {reason.description}
            </p>
            
          </article>
        ))}
        
      </div>

      </div>

    </section>
  );
}

export default WhyChooseUsSection;