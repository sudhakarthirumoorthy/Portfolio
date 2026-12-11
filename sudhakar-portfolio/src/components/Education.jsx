import "./Education.css";

function Education() {

  const educationData = [
    {
      id: 1,
      year: "2026 - Present",
      title: "Full Stack Development with AI",
      institution: "Professional Learning Program",
      description:
        "Developing practical skills in frontend development, backend development, databases, artificial intelligence and modern software technologies.",
      icon: "bi-code-slash",
      status: "Currently Learning",
      skills: [
        "Python",
        "React",
        "Django",
        "Artificial Intelligence"
      ]
    },
    {
      id: 2,
      year: "2026",
      title: "Master of Computer Applications",
      institution: "K S R College of Engineering",
      description:
        "Completed postgraduate studies in computer applications with an interest in artificial intelligence, machine learning and software development.",
      icon: "bi-mortarboard",
      status: "Completed",
      skills: [
        "Python",
        "Machine Learning",
        "Deep Learning",
        "Software Development"
      ]
    },
    {
      id: 3,
      year: "2024",
      title: "B.Sc. Computer Science",
      institution: "Undergraduate Degree",
      description:
        "Developed a foundation in computer science, programming, problem-solving and database management.",
      icon: "bi-mortarboard",
      status: "Completed",
      skills: [
        "Programming",
        "OOP",
        "Database",
        "Computer Science"
      ]
    }
  ];

  return (
    <section id="education" className="education-section">

      <div className="container">

        {/* Section Heading */}

        <div className="section-heading mb-5">

          <p className="section-label">
            02 / MY JOURNEY
          </p>

          <h2 className="section-title">
            Learning. Growing. <span>Building.</span>
          </h2>

          <p className="education-subtitle">
            My academic background and continuous
            journey of learning new technologies.
          </p>

        </div>

        {/* Education Timeline */}

        <div className="education-timeline">

          {educationData.map((item) => (

            <div className="timeline-item" key={item.id}>

              {/* Timeline Icon */}

              <div className="timeline-icon">
                <i className={`bi ${item.icon}`}></i>
              </div>

              {/* Education Card */}

              <div className="education-card">

                <div className="d-flex flex-wrap
                                align-items-center
                                justify-content-between gap-2 mb-3">

                  <span className="education-year">

                    <i className="bi bi-calendar3 me-2"></i>

                    {item.year}

                  </span>

                  <span
                    className={`education-status ${
                      item.status === "Completed"
                        ? "status-completed"
                        : "status-learning"
                    }`}
                  >

                    {item.status}

                  </span>

                </div>

                <h3 className="education-title">
                  {item.title}
                </h3>

                <h4 className="education-institution">

                  <i className="bi bi-building me-2"></i>

                  {item.institution}

                </h4>

                <p className="education-description">
                  {item.description}
                </p>

                {/* Skills */}

                <div className="d-flex flex-wrap gap-2">

                  {item.skills.map((skill) => (

                    <span
                      className="education-skill"
                      key={skill}
                    >
                      {skill}
                    </span>

                  ))}

                </div>

              </div>

            </div>

          ))}

        </div>

      </div>

    </section>
  );
}

export default Education;
