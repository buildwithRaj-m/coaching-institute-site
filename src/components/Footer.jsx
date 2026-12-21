function Footer() {
  return (
    <footer className="site-footer">

      <div className="container footer-container">

        <div className="footer-main">

      <div className="footer-brand">

        <a href="#home">
          Bright Future Coaching
        </a>

        <p>
          Supporting students through structured learning
          and competitive examination preparation.
        </p>

      </div>

      <nav aria-label="Footer navigation">

        <ul className="footer-nav-list">

          <li>
            <a href="#home">Home</a>
          </li>

          <li>
            <a href="#courses">Courses</a>
          </li>

          <li>
            <a href="#testimonials">Testimonials</a>
          </li>

          <li>
            <a href="#about">About</a>
          </li>

          <li>
            <a href="#why-choose-us">Why Choose Us</a>
          </li>

          <li>
            <a href="#contact">Contact</a>
          </li>

        </ul>

      </nav>

      </div>

      <p className="footer-copyright">
         © {new Date().getFullYear()} Bright Future Coaching.
         All rights reserved.
      </p>

      </div>

    </footer>
  )
}

export default Footer;