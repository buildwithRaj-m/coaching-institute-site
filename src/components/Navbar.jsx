import { useState } from "react";

function Navbar({
  language,
  onLanguageChange,
  content
}) {

  const [isMenuOpen, setIsMenuOpen] = useState(false);

  function closeMenu() {
    setIsMenuOpen(false);
  }

  return(
    <header className="site-header">

      {/* Institute Logo and Name */}
      <a 
      className="site-header__brand" 
      href="#home"
      onClick={closeMenu}
      >
        Bright Future Coaching
      </a>

      {/* Mobile Menu Toggle */}
      <button
      className="site-header__menu-toggle"
      type="button"
      aria-label={
        isMenuOpen 
        ? content.menuCloseLabel
        : content.menuOpenLabel
      }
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
      <nav aria-label={content.mainNavigationLabel}>
        <ul className="site-header__nav-list">

          <li>
            <a href="#home" onClick={closeMenu}>{content.home}</a>
          </li>

          <li>
            <a href="#courses" onClick={closeMenu}>{content.courses}</a>
          </li>

          <li>
            <a href="#about" onClick={closeMenu}>{content.about}</a>
          </li>

          <li>
            <a href="#contact" onClick={closeMenu}>{content.contact}</a>
          </li>

        </ul>
      </nav>

      {/* Language and Enquiry Actions */}
      <div className="site-header__actions">

        <div>
          <label htmlFor="site-language">
            {content.languageLabel}
          </label>

          <select
          id="site-language"
          name="language"
          value={language}
          onChange={(event) => onLanguageChange(event.target.value)}
          >
            <option value="en">English</option>
            <option value="hi">हिन्दी</option>
          </select>
        </div>

        <a 
        className="button button--primary"
        href="#contact"
        onClick={closeMenu}
        >
          {content.enquireNow}
        </a>

        </div>

      </div>

    </header>
  );
}

export default Navbar;