import "./Projects.css";

// Project Images

import skincareImage from "../assets/skincare-ai.png";
import glowcareImage from "../assets/glowcare.png";
import portfolioImage from "../assets/portfolio.png";

function Projects() {

  const projectsData = [

    // Project 1

    {
      id: 1,
      number: "01",
      title: "Smart Facial Skincare Recommendation System",
      category: "Artificial Intelligence",

      description:
        "An AI-powered system that analyzes facial skin concerns using deep learning and provides personalized skincare recommendations.",

      image: skincareImage,

      technologies: [
        "Python",
        "TensorFlow",
        "Deep Learning",
        "Computer Vision"
      ],

      github: "",
      demo: ""
    },

    // Project 2

    {
      id: 2,
      number: "02",
      title: "GlowCare",
      category: "Web Development",

      description:
        "A responsive skincare website featuring skincare products, skin types, product categories and daily skincare routines.",

      image: glowcareImage,

      technologies: [
        "HTML5",
        "CSS3"
      ],

      github: "",
      demo: ""
    },

    // Project 3

    {
      id: 3,
      number: "03",
      title: "Personal Portfolio",
      category: "Frontend Development",

      description:
        "A modern and responsive personal portfolio showcasing my technical skills, educational journey and development projects.",

      image: portfolioImage,

      technologies: [
        "React.js",
        "Bootstrap 5",
        "JavaScript",
        "CSS3"
      ],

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

        <div className="row g-4 justify-content-center">

          {projectsData.map((project) => (

            <div
              className="col-12 col-md-6 col-lg-4"
              key={project.id}
            >

              <article className="project-card">

                {/* Project Image */}

                <div className="project-cover">

                  <img
                    src={project.image}
                    alt={`${project.title} project cover`}
                    className="project-image"
                    loading="lazy"
                  />

                  <span className="project-number">
                    {project.number}
                  </span>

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

                  {/* Technologies */}

                  <div className="project-technologies">

                    {project.technologies.map((tech) => (

                      <span key={tech}>
                        {tech}
                      </span>

                    ))}

                  </div>

                  {/* GitHub and Live Demo */}

                  {(project.github || project.demo) && (

                    <div className="project-links">

                      {project.github && (

                        <a
                          href={project.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="project-github"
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
                          className="project-demo"
                        >

                          Live Demo
                          <i className="bi bi-arrow-up-right"></i>

                        </a>

                      )}

                    </div>

                  )}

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
