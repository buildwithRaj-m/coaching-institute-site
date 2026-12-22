function Footer({ content }) {
  return (
    <footer className="site-footer">

      <div className="container footer-container">

        <div className="footer-main">

          <div className="footer-brand">

            <a href="#home">
              Bright Future Coaching
            </a>

            <p>
              {content.brandDescription}
            </p>

          </div>

          <nav aria-label={content.navigationLabel}>

            <ul className="footer-nav-list">

              <li>
                <a href="#home">{content.home}</a>
              </li>

              <li>
                <a href="#courses">{content.courses}</a>
              </li>

              <li>
                <a href="#testimonials">{content.testimonials}</a>
              </li>

              <li>
                <a href="#about">{content.about}</a>
              </li>

              <li>
                <a href="#why-choose-us">{content.whyChooseUs}</a>
              </li>

              <li>
                <a href="#contact">{content.contact}</a>
              </li>

            </ul>

          </nav>

        </div>

        <p className="footer-copyright">
          © {new Date().getFullYear()} Bright Future Coaching.
          {" "}{content.copyright}
        </p>

      </div>

    </footer>
  );
}

export default Footer;