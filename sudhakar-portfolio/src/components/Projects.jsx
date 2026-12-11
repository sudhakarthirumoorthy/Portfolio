import "./Projects.css";

function Projects() {

  const projectsData = [
    {
      id: 1,
      number: "01",
      title: "Smart Facial Skincare Recommendation System",
      category: "Artificial Intelligence",
      description:
        "An AI-based system that analyzes facial skin concerns and provides personalized skincare recommendations.",
      technologies: [
        "Python",
        "TensorFlow",
        "Deep Learning"
      ],
      icon: "bi bi-cpu",
      github: "",
      demo: ""
    },
    {
      id: 2,
      number: "02",
      title: "GlowCare",
      category: "Web Development",
      description:
        "A responsive skincare website featuring product categories, skin types and skincare routines.",
      technologies: [
        "HTML5",
        "CSS3"
      ],
      icon: "bi bi-flower1",
      github: "",
      demo: ""
    },
    {
      id: 3,
      number: "03",
      title: "Personal Portfolio",
      category: "Frontend Development",
      description:
        "A modern personal portfolio showcasing my technical skills, education and development projects.",
      technologies: [
        "React.js",
        "Bootstrap 5",
        "CSS3"
      ],
      icon: "bi bi-window",
      github: "",
      demo: ""
    }
  ];

  return (
    <section id="projects" className="projects-section">

      <div className="container">

        {/* Section Heading */}

        <div className="section-heading mb-5">

          <p className="section-label">
            04 / PROJECTS
          </p>

          <h2 className="section-title">
            Selected <span>works.</span>
          </h2>

          <p className="projects-subtitle">
            Turning ideas into real-world applications
            through development and artificial intelligence.
          </p>

        </div>

        {/* Project Cards */}

        <div className="row g-4">

          {projectsData.map((project) => (

            <div
              className="col-lg-4 col-md-6"
              key={project.id}
            >

              <article className="project-card">

                {/* Project Cover */}

                <div className="project-cover">

                  <span className="project-number">
                    {project.number}
                  </span>

                  <i className={project.icon}></i>

                </div>

                {/* Project Content */}

                <div className="project-content">

                  <p className="project-category">
                    {project.category}
                  </p>

                  <h3 className="project-title">
                    {project.title}
                  </h3>

                  <p className="project-description">
                    {project.description}
                  </p>

                  {/* Technology Tags */}

                  <div className="project-technologies">

                    {project.technologies.map((tech) => (

                      <span key={tech}>
                        {tech}
                      </span>

                    ))}

                  </div>

                  {/* Project Links */}

                  <div className="project-links">

                    {project.github && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <i className="bi bi-github"></i>
                        GitHub
                      </a>
                    )}

                    {project.demo && (
                      <a
                        href={project.demo}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        Live Demo
                        <i className="bi bi-arrow-up-right"></i>
                      </a>
                    )}

                  </div>

                </div>

              </article>

            </div>

          ))}

        </div>

      </div>

    </section>
  );
}

export default Projects;
