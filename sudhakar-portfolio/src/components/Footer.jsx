import "./Footer.css";

// Social Media Logos

import githubLogo from "../assets/contact/github-svgrepo-com.svg";
import linkedinLogo from "../assets/contact/linkedin-svgrepo-com.svg";
import gmailLogo from "../assets/contact/gmail-svgrepo-com.svg";

function Footer() {

  // Your Email Address

  const email = "sudhakarthirumoorthy4@gmail.com";

  // Quick Navigation Links

  const quickLinks = [
    { name: "Home", href: "#home" },
    { name: "About", href: "#about" },
    { name: "Education", href: "#education" },
    { name: "Skills", href: "#skills" },
    { name: "Projects", href: "#projects" },
    { name: "Experience", href: "#experience" },
    { name: "Certifications", href: "#certifications" },
    { name: "Contact", href: "#contact" }
  ];

  // Social Media Links

  const socialLinks = [
    {
      id: 1,
      name: "GitHub",
      logo: githubLogo,
      href: "https://github.com/sudhakarthirumoorthy"
    },

    {
      id: 2,
      name: "LinkedIn",
      logo: linkedinLogo,
      href: "https://www.linkedin.com/in/sudhakarthiru4"
    },

    {
      id: 3,
      name: "Gmail",
      logo: gmailLogo,
      href: `mailto:${email}`
    }
  ];

  // Back to Top Function

  function scrollToTop() {

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    window.scrollTo({
      top: 0,
      behavior: reducedMotion ? "instant" : "smooth"
    });

  }

  // Automatically Update Copyright Year

  const currentYear = new Date().getFullYear();

  return (

    <footer className="portfolio-footer">

      <div className="container">

        {/* Footer Main Content */}

        <div className="footer-main">

          <div className="row g-5">

            {/* Left Side - Personal Information */}

            <div className="col-lg-5">

              <a href="#home" className="footer-brand">
                Sudhakar<span>.</span>
              </a>

              <p className="footer-role">
                Full Stack Developer & AI Enthusiast
              </p>

              <p className="footer-description">
                Building modern web experiences and
                intelligent solutions through code,
                creativity, and continuous learning.
              </p>

              {/* Social Media Logos */}

              <div className="footer-socials">

                {socialLinks.map((social) => (

                  <a
                    key={social.id}
                    href={social.href}
                    target={
                      social.href.startsWith("https")
                        ? "_blank"
                        : undefined
                    }
                    rel="noopener noreferrer"
                    className="footer-social-link"
                    aria-label={social.name}
                    title={social.name}
                  >

                    <img
                      src={social.logo}
                      alt={social.name}
                      loading="lazy"
                    />

                  </a>

                ))}

              </div>

            </div>

            {/* Middle - Quick Links */}

            <div className="col-lg-4 col-md-7">

              <h3 className="footer-heading">
                Quick Links
              </h3>

              <div className="footer-links">

                {quickLinks.map((link) => (

                  <a
                    key={link.name}
                    href={link.href}
                  >

                    <i
                      className="bi bi-chevron-right"
                      aria-hidden="true"
                    ></i>

                    {link.name}

                  </a>

                ))}

              </div>

            </div>

            {/* Right Side - Contact CTA */}

            <div className="col-lg-3 col-md-5">

              <h3 className="footer-heading">
                Let's Connect
              </h3>

              <p className="footer-connect-text">
                Open to exciting opportunities,
                collaborations and new projects.
              </p>

              <a
                href="#contact"
                className="footer-contact-btn"
              >

                Let's Talk

                <i className="bi bi-arrow-up-right"></i>

              </a>

            </div>

          </div>

        </div>

        {/* Footer Bottom */}

        <div className="footer-bottom">

          <div className="footer-copyright">

            <p>
              © {currentYear} Sudhakar.
              All rights reserved.
            </p>

            <p>
              Designed & Developed with
              <i className="bi bi-heart-fill footer-heart"></i>
              using React.
            </p>

          </div>

          {/* Back to Top Button */}

          <button
            type="button"
            className="footer-top-btn"
            onClick={scrollToTop}
            aria-label="Back to top"
            title="Back to top"
          >

            <i className="bi bi-arrow-up"></i>

          </button>

        </div>

      </div>

    </footer>

  );

}

export default Footer;
