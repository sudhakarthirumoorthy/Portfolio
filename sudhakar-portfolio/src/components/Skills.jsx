import { useState } from "react";
import "./Skills.css";

function Skills() {

  const [activeCategory, setActiveCategory] = useState("All");

  // Categories

  const categories = [
    "All",
    "Frontend",
    "Backend",
    "Database",
    "AI & Automation",
    "Developer Tools"
  ];

  // Skills Data

  const skillsData = [

    // Frontend

    {
      id: 1,
      name: "HTML5",
      category: "Frontend",
      icon: "devicon-html5-plain colored"
    },
    {
      id: 2,
      name: "CSS3",
      category: "Frontend",
      icon: "devicon-css3-plain colored"
    },
    {
      id: 3,
      name: "Bootstrap 5",
      category: "Frontend",
      icon: "devicon-bootstrap-plain colored"
    },
    {
      id: 4,
      name: "JavaScript",
      category: "Frontend",
      icon: "devicon-javascript-plain colored"
    },
    {
      id: 5,
      name: "React.js",
      category: "Frontend",
      icon: "devicon-react-original colored"
    },

    // Backend

    {
      id: 6,
      name: "Python",
      category: "Backend",
      icon: "devicon-python-plain colored"
    },
    {
      id: 7,
      name: "Django",
      category: "Backend",
      icon: "devicon-django-plain colored"
    },

    // Database

    {
      id: 8,
      name: "SQL",
      category: "Database",
      icon: "bi bi-database-fill",
      color: "#00758f"
    },
    {
      id: 9,
      name: "MongoDB",
      category: "Database",
      icon: "devicon-mongodb-plain colored"
    },

    // AI & Automation

    {
      id: 10,
      name: "TensorFlow",
      category: "AI & Automation",
      icon: "devicon-tensorflow-original colored"
    },
    {
      id: 11,
      name: "n8n",
      category: "AI & Automation",
      image: "https://cdn.simpleicons.org/n8n/EA4B71",
      icon: "bi bi-diagram-3",
      color: "#EA4B71"
    },
    {
      id: 12,
      name: "Prompt Engineering",
      category: "AI & Automation",
      icon: "bi bi-chat-square-text",
      color: "#10a37f"
    },
    {
      id: 13,
      name: "AI Agents",
      category: "AI & Automation",
      icon: "bi bi-robot",
      color: "#6366f1"
    },

    // Developer Tools

    {
      id: 14,
      name: "GitHub",
      category: "Developer Tools",
      icon: "devicon-github-original"
    },
    {
      id: 15,
      name: "Docker",
      category: "Developer Tools",
      icon: "devicon-docker-plain colored"
    }

  ];

  // Filter Skills

  const filteredSkills =
    activeCategory === "All"
      ? skillsData
      : skillsData.filter(
          (skill) => skill.category === activeCategory
        );

  return (
    <section id="skills" className="skills-section">

      <div className="container">

        {/* Section Heading */}

        <div className="section-heading mb-5">

          <p className="section-label">
            03 / TECHNICAL SKILLS
          </p>

          <h2 className="section-title">
            My technical <span>toolkit.</span>
          </h2>

          <p className="skills-subtitle">
            Exploring Full Stack Development,
            Artificial Intelligence, Prompt Engineering,
            AI Agents and Workflow Automation.
          </p>

        </div>

        {/* Category Filter Buttons */}

        <div className="skill-filters">

          {categories.map((category) => (

            <button
              type="button"
              key={category}
              className={`skill-filter-btn ${
                activeCategory === category ? "active" : ""
              }`}
              onClick={() => setActiveCategory(category)}
              aria-pressed={activeCategory === category}
            >
              {category}
            </button>

          ))}

        </div>

        {/* Skills Grid */}

        <div className="skills-grid">

          {filteredSkills.map((skill) => (

            <div className="skill-card" key={skill.id}>

              {/* Technology Logo */}

              <div className="skill-icon">

                {skill.image && (

                  <img
                    src={skill.image}
                    alt={`${skill.name} logo`}
                    className="skill-logo"
                    loading="lazy"
                    onError={(event) => {
                      event.currentTarget.hidden = true;
                      event.currentTarget.nextElementSibling.hidden = false;
                    }}
                  />

                )}

                <i
                  className={skill.icon}
                  style={{ color: skill.color }}
                  hidden={Boolean(skill.image)}
                  aria-hidden="true"
                ></i>

              </div>

              {/* Skill Name Only */}

              <h3 className="skill-name">
                {skill.name}
              </h3>

            </div>

          ))}

        </div>

      </div>

    </section>
  );
}

export default Skills;
