import { useState } from "react";

function Navbar() {

  const [isMenuOpen, setIsMenuOpen] = useState(false);

  function closeMenu() {
    setIsMenuOpen(false);
  }

  return(
    <header className="site-header">

      {/* Institute Logo and Name */}
      <a className="site-header__brand" href="#home">
        Bright Future Coaching
      </a>

      {/* Mobile Menu Toggle */}
      <button
      className="site-header__menu-toggle"
      type="button"
      aria-label={isMenuOpen ? "Close navigation menu" : "Open navigation menu"}
      aria-expanded={isMenuOpen}
      aria-controls="site-navigation-panel"
      onClick={() => setIsMenuOpen((currentState) => !currentState)}
      >
        <span
        className={`site-header__menu-icon ${
          isMenuOpen ? "site-header__menu-icon--open" : ""
        }`}
        aria-hidden="true"
        >
          <span></span>
          <span></span>
          <span></span>
        </span>
        </button>

        {/* Main Navigation */}
        <div
        id="site-navigation-panel"
        className={`site-header__menu-panel ${
          isMenuOpen ? "site-header__menu-panel--open": ""
        }`}
        >

          {/*Main Navigation */}
      <nav aria-label="Main navigation">
        <ul className="site-header__nav-list">

          <li>
            <a href="#home" onClick={closeMenu}>Home</a>
          </li>

          <li>
            <a href="#courses" onClick={closeMenu}>Courses</a>
          </li>

          <li>
            <a href="#about" onClick={closeMenu}>About</a>
          </li>

          <li>
            <a href="#contact" onClick={closeMenu}>Contact</a>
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
        href="#contact"
        onClick={closeMenu}
        >
          Enquire Now
        </a>

        </div>

      </div>

    </header>
  );
}

export default Navbar;