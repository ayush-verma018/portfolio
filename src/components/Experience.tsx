import { motion } from "framer-motion";
import { ArrowUpRight, BriefcaseBusiness, CalendarDays } from "lucide-react";

const experiences = [
  {
    company: "Deloitte India",
    role: "Software Engineer",
    duration: "June 2024 – Present",
    type: "Full-time",
    projects: [
      {
        name: "Change Central",
        subtitle: "Enterprise Change Management Platform",
        technologies: ["React.js", "Node.js", "PostgreSQL", "Nginx", "AWS"],
        points: [
          "Developed frontend and backend features for an enterprise change management platform using React.js and Node.js.",
          "Built an authentication microservice supporting Single Sign-On (SSO) and email-based login.",
          "Configured Nginx routing across backend microservices and developed an organization-wide survey module supporting multiple question types, shareable links, and response analytics.",
        ],
      },
      {
        name: "TotalTestware",
        subtitle: "Test Automation Platform",
        technologies: [
          "JavaScript",
          "TypeScript",
          "Python",
          "PostgreSQL",
          "Selenium",
          "OpenCV",
          "WebSockets",
        ],
        points: [
          "Developed an internal API testing tool that reduced Postman usage to almost zero within the office, supporting automated REST and WSDL-based API testing.",
          "Implemented self-healing and impact analysis using DOM analysis, OpenCV, and WebDriver, improving test stability by 40% and reducing false failures by 80%.",
          "Built Smart Scheduling using Socket.IO and microservices to coordinate automated test execution.",
          "Developed accessibility analysis features aligned with WCAG and GIGW guidelines, including dashboard reporting and VPAT support.",
          "Integrated Koli AI/MCP capabilities to reduce test case generation effort by approximately 70%; resolved 100+ production bugs and change requests.",
        ],
      },
    ],
  },
  {
    company: "Infomatics",
    role: "Frontend Development Intern",
    duration: "December 2023 – February 2024",
    type: "Internship",
    projects: [
      {
        name: "Transportation ERP",
        subtitle: "Enterprise Resource Planning Platform",
        technologies: ["React.js"],
        points: [
          "Contributed to frontend development of a transportation ERP platform using React.js.",
          "Developed user-facing components and interfaces to support the platform's workflows.",
        ],
      },
    ],
  },
];

export default function Experience() {
  return (
    <section id="experience" className="experience-section">
      <div className="experience-container">
        <motion.div
          className="experience-header"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <p className="section-eyebrow">02 — EXPERIENCE</p>
          <h2 className="experience-heading">
            Where I've <span>worked.</span>
          </h2>
          <p className="experience-intro">
            My professional journey, the products I've contributed to, and the
            engineering problems I've worked on.
          </p>
        </motion.div>

        <div className="experience-timeline">
          {experiences.map((experience, index) => (
            <motion.div
              key={experience.company}
              className="experience-item"
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55, delay: index * 0.1 }}
            >
              <div className="timeline-marker">
                <BriefcaseBusiness size={17} />
              </div>

              <div className="experience-content">
                <div className="experience-top">
                  <div>
                    <h3 className="experience-company">{experience.company}</h3>
                    <p className="experience-role">{experience.role}</p>
                  </div>

                  <div className="experience-meta">
                    <span className="experience-duration">
                      <CalendarDays size={14} />
                      {experience.duration}
                    </span>
                    <span className="experience-type">{experience.type}</span>
                  </div>
                </div>

                <div className="experience-projects">
                  {experience.projects.map((project) => (
                    <div key={project.name} className="experience-project">
                      <div className="project-heading">
                        <div>
                          <h4>{project.name}</h4>
                          <p>{project.subtitle}</p>
                        </div>
                        <ArrowUpRight size={18} className="project-arrow" />
                      </div>

                      <div className="experience-technologies">
                        {project.technologies.map((technology) => (
                          <span key={technology}>{technology}</span>
                        ))}
                      </div>

                      <ul className="experience-points">
                        {project.points.map((point, pointIndex) => (
                          <li key={pointIndex}>{point}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
