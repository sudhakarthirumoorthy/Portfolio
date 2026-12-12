import "./Experience.css";

// Company Logos
import tcsLogo from "../assets/Logos/tcs.png";
import kaptasLogo from "../assets/Logos/kaptas.jpg";
import samanyastraLogo from "../assets/Logos/samanyastra.png";
import thiranLogo from "../assets/Logos/thiran360ai_logo.jpg";

function Experience() {

  const experienceData = [
    {
      id: 1,
      role: "IT Manager",
      company: "TCS iON",
      type: "Part-time",
      date: "Mar 2022 - Jan 2026",
      duration: "3 yrs 11 mos",
      location: "Erode, Tamil Nadu, India",
      mode: "On-site",
      logo: tcsLogo,
      skills: ["Networking"]
    },

    {
      id: 2,
      role: "React Developer Intern",
      company: "Thiran360AI",
      type: "Full-time",
      date: "Jul 2025",
      duration: "1 mo",
      location: "Gopichettipalayam, Tamil Nadu, India",
      mode: "On-site",
      logo: thiranLogo,
      skills: ["Web Development"]
    },

    {
      id: 3,
      role: "Frontend Developer",
      company: "Samanyastra",
      type: "Full-time",
      date: "Feb 2025 - Mar 2025",
      duration: "2 mos",
      location: "Bengaluru, Karnataka, India",
      mode: "Remote",
      logo: samanyastraLogo,
      skills: ["Web Development"]
    },

    {
      id: 4,
      role: "Web Application Developer",
      company: "KAPTAS Technologies",
      type: "Internship",
      date: "Jun 2023",
      duration: "1 mo",
      location: "Coimbatore, Tamil Nadu, India",
      mode: "On-site",
      logo: kaptasLogo,
      skills: ["Web Development"]
    }
  ];

  return (
    <section id="experience" className="experience-section">

      <div className="container">

        {/* Section Heading */}

        <div className="section-heading mb-5">

          <p className="section-label">
            05 / EXPERIENCE
          </p>

          <h2 className="section-title">
            Where I've <span>worked.</span>
          </h2>

          <p className="experience-subtitle">
            My professional journey across technology
            and web development.
          </p>

        </div>

        {/* Experience Grid */}

        <div className="experience-grid">

          {experienceData.map((experience) => (

            <article
              className="experience-card"
              key={experience.id}
            >

              {/* Company Logo and Number */}

              <div className="experience-header">

                <div className="experience-logo">

                  <img
                    src={experience.logo}
                    alt={`${experience.company} logo`}
                    loading="lazy"
                  />

                </div>

                <span className="experience-number">
                 {String(experience.id).padStart(2, "0")}
                </span>

              </div>

              {/* Company Name */}

              <p className="experience-company">
                {experience.company}
              </p>

              {/* Job Role */}

              <h3 className="experience-role">
                {experience.role}
              </h3>

              {/* Employment Type and Mode */}

              <div className="experience-badges">

                <span className="experience-type">
                  {experience.type}
                </span>

                <span className="experience-mode">

                  <i className="bi bi-laptop"></i>

                  {experience.mode}

                </span>

              </div>

              {/* Experience Details */}

              <div className="experience-details">

                <p>
                  <i className="bi bi-calendar3"></i>
                  {experience.date}
                </p>

                <p>
                  <i className="bi bi-clock"></i>
                  {experience.duration}
                </p>

                <p>
                  <i className="bi bi-geo-alt"></i>
                  {experience.location}
                </p>

              </div>

              {/* Skills */}

              {experience.skills.length > 0 && (

                <div className="experience-skills">

                  {experience.skills.map((skill) => (

                    <span key={skill}>

                      <i className="bi bi-code-slash"></i>

                      {skill}

                    </span>

                  ))}

                </div>

              )}

            </article>

          ))}

        </div>

      </div>

    </section>
  );
}

export default Experience;
