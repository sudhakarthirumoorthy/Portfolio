import "./Hero.css";
import profile from "../assets/profile.png";

function Hero() {

  const socialLinks = [
    {
      name: "GitHub",
      icon: "bi-github",
      url: "https://github.com/sudhakarthirumoorthy"
    },
    {
      name: "LinkedIn",
      icon: "bi-linkedin",
      url: "https://www.linkedin.com/in/sudhakarthiru4"
    },
    {
      name: "Email",
      icon: "bi-envelope",
      url: "mailto:sudhakarthirumoorthy4@gmail.com"
    }
  ];

  return (
    <section id="home" className="hero-section">

      <div className="container">

        <div className="row align-items-center g-5">

          {/* Left Side - Content */}

          <div className="col-lg-7">

            <div className="hero-content">

              <div className="availability">
                <span className="status-dot"></span>
                Open to Opportunities
              </div>

              <p className="hero-greeting">
                Hello, I'm
              </p>

              <h1 className="hero-name">
                Sudhakar<span>.</span>
              </h1>

              <h2 className="hero-role">
                Full Stack Developer
                <br />
                <span>& AI Enthusiast</span>
              </h2>

              <p className="hero-description">
                An MCA graduate passionate about building
                modern web applications and exploring
                intelligent solutions through artificial
                intelligence.
              </p>

              {/* Action Buttons */}

              <div className="d-flex flex-wrap gap-3 mt-4">

                <a
                  href="#projects"
                  className="btn hero-primary-btn rounded-pill"
                >
                  Explore My Work
                  <i className="bi bi-arrow-up-right ms-2"></i>
                </a>

                <a
                  href={`${import.meta.env.BASE_URL}resume.pdf`}
                  download
                  className="btn hero-secondary-btn rounded-pill"
                >
                  <i className="bi bi-download me-2"></i>
                  Download CV
                </a>

              </div>

              {/* Social Media Links */}

              <div className="social-links d-flex gap-3 mt-4">

                {socialLinks.map((social) => (

                  <a
                    key={social.name}
                    href={social.url}
                    target={social.name === "Email" ? undefined : "_blank"}
                    rel="noopener noreferrer"
                    aria-label={social.name}
                    title={social.name}
                    className="social-icon"
                  >

                    <i className={`bi ${social.icon}`}></i>

                  </a>

                ))}

              </div>

            </div>

          </div>

          {/* Right Side - Profile Image */}

          <div className="col-lg-5">

            <div className="hero-image-wrapper">

              <div className="image-background"></div>

              <img
                src={profile}
                alt="Sudhakar"
                className="hero-image img-fluid"
              />

              <div className="floating-card ai-card">
                <i className="bi bi-cpu"></i>
                <span>AI Enthusiast</span>
              </div>

              <div className="floating-card education-card">
                <i className="bi bi-mortarboard"></i>
                <span>MCA Graduate</span>
              </div>

            </div>

          </div>

        </div>

        {/* Scroll Indicator */}

        <a href="#about" className="scroll-indicator">

          <span>Scroll to Explore</span>
          <i className="bi bi-arrow-down"></i>

        </a>

      </div>

    </section>
  );
}

export default Hero;
