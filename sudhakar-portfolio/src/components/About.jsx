import "./About.css";
import profile from "../assets/profile.png";

function About() {

  const personalDetails = [
    {
      icon: "bi-mortarboard",
      title: "Education",
      value: "MCA Graduate"
    },
    {
      icon: "bi-code-slash",
      title: "Specialization",
      value: "Full Stack & AI"
    },
    {
      icon: "bi-geo-alt",
      title: "Location",
      value: "Coimbatore, India"
    },
    {
      icon: "bi-briefcase",
      title: "Availability",
      value: "Open to Work"
    }
  ];

  return (
    <section id="about" className="about-section">

      <div className="container">

        {/* Section Heading */}

        <div className="section-heading mb-5">

          <p className="section-label">
            01 / ABOUT ME
          </p>

          <h2 className="section-title">
            Behind the <span>code.</span>
          </h2>

        </div>

        <div className="row align-items-center g-5">

          {/* Left Side - Profile Image */}

          <div className="col-lg-5">

            <div className="about-image-wrapper">

              <img
                src={profile}
                alt="Sudhakar"
                className="about-image img-fluid"
                loading="lazy"
              />

              <div className="about-image-label">

                <i className="bi bi-code-slash"></i>

                <span>Passionate about technology</span>

              </div>

            </div>

          </div>

          {/* Right Side - About Content */}

          <div className="col-lg-7">

            <div className="about-content">

              <h3 className="about-name">
                Hi, I'm Sudhakar<span>.</span>
              </h3>

              <p className="about-description">

                I am a Master of Computer Applications
                graduate with a strong interest in
                Full Stack Development and Artificial
                Intelligence.

              </p>

              <p className="about-description">

                I enjoy building responsive web applications,
                solving real-world problems through programming,
                and exploring intelligent solutions using
                machine learning and modern AI technologies.

              </p>

              <p className="about-description">

                My goal is to become a skilled Full Stack
                and AI Developer who creates meaningful,
                scalable and user-friendly digital experiences.

              </p>

              {/* Personal Information Cards */}

              <div className="row g-3 mt-3">

                {personalDetails.map((detail) => (

                  <div
                    className="col-12 col-sm-6"
                    key={detail.title}
                  >

                    <div className="about-detail-card">

                      <div className="detail-icon">

                        <i className={`bi ${detail.icon}`}></i>

                      </div>

                      <div>

                        <p className="detail-title">
                          {detail.title}
                        </p>

                        <h5 className="detail-value">
                          {detail.value}
                        </h5>

                      </div>

                    </div>

                  </div>

                ))}

              </div>

              {/* Contact Button */}

              <a
                href="#contact"
                className="btn about-contact-btn rounded-pill mt-4"
              >

                Let's Connect

                <i className="bi bi-arrow-up-right ms-2"></i>

              </a>

            </div>

          </div>

        </div>

      </div>

    </section>
  );
}

export default About;
