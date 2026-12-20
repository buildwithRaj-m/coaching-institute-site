function Navbar() {
  return(
    <header className="site-header">

      {/* Institute Logo and Name */}
      <a className="site-header__brand" href="#home">
        Bright Future Coaching
      </a>

      {/*Main Navigation */}
      <nav aria-label="Main navigation">
        <ul className="site-header__nav-list">

          <li>
            <a href="#home">Home</a>
          </li>

          <li>
            <a href="#courses">Courses</a>
          </li>

          <li>
            <a href="#about">About</a>
          </li>

          <li>
            <a href="#contact">Contact</a>
          </li>

        </ul>
      </nav>

      {/* Language and Enquiry Actions */}
      <div className="site-header__actions">

        <div>
          <label htmlFor="site-language">
            Language
          </label>

          <select
          id="site-language"
          name="language"
          defaultValue="en"
          >
            <option value="en">English</option>
            <option value="hi">Hindi</option>
          </select>
        </div>

        <a 
        className="button button--primary"
        href="#contact">
          Enquire Now
        </a>

      </div>

    </header>
  );
}

export default Navbar;