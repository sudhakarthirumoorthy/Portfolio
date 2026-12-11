import { useState } from "react";
import "./Navbar.css";

function Navbar() {

  const [isOpen, setIsOpen] = useState(false);

  // Navigation links array

const navLinks = [
  { name: "Home", path: "#home" },
  { name: "About", path: "#about" },
  { name: "Education", path: "#education" },
  { name: "Skills", path: "#skills" },
  { name: "Projects", path: "#projects" },
  { name: "Contact", path: "#contact" }
];

  return (

    <nav className="navbar navbar-expand-lg portfolio-navbar shadow-sm">

      <div className="container-fluid px-3 px-lg-4">

        {/* Logo */}

        <a
          className="navbar-brand"
          href="#home"
          onClick={() => setIsOpen(false)}
        >
          SUDHAKAR<span>.</span>
        </a>

        {/* Mobile Hamburger Button */}

        <button
          type="button"
          className="navbar-toggler border-0"
          onClick={() => setIsOpen(prev => !prev)}
          aria-label={isOpen ? "Close menu" : "Open menu"}
          aria-expanded={isOpen}
          aria-controls="portfolio-menu"
        >

          <i className={`bi ${isOpen ? "bi-x-lg" : "bi-list"}`}></i>

        </button>

        {/* Navigation Menu */}

        <div
          id="portfolio-menu"
          className={`collapse navbar-collapse ${isOpen ? "show" : ""}`}
        >

          <ul className="navbar-nav mx-auto gap-lg-3">

            {navLinks.map((link) => (

              <li className="nav-item" key={link.path}>

                <a
                  className="nav-link"
                  href={link.path}
                  onClick={() => setIsOpen(false)}
                >
                  {link.name}
                </a>

              </li>

            ))}

          </ul>

          {/* Contact Button */}

          <a
            href="#contact"
            className="btn contact-btn rounded-pill"
            onClick={() => setIsOpen(false)}
          >

            Let's Talk

            <i className="bi bi-arrow-up-right ms-2"></i>

          </a>

        </div>

      </div>

    </nav>

  );
}

export default Navbar;
