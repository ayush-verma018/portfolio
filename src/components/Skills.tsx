import { motion } from "framer-motion";
import { Code2, Monitor, Server, Database, Cloud, Wrench } from "lucide-react";

const skillCategories = [
  {
    title: "Languages",
    description: "Programming languages and web fundamentals",
    icon: Code2,
    skills: [
      "JavaScript",
      "TypeScript",
      "Python",
      "C++",
      "Java",
      "HTML",
      "CSS",
    ],
  },
  {
    title: "Frontend Development",
    description: "Building responsive and interactive interfaces",
    icon: Monitor,
    skills: ["React.js", "Redux Toolkit", "Tailwind CSS", "Responsive Design"],
  },
  {
    title: "Backend Development",
    description: "Building APIs and scalable application services",
    icon: Server,
    skills: [
      "Node.js",
      "NestJS",
      "Express.js",
      "Microservices",
      "REST APIs",
      "WebSockets",
    ],
  },
  {
    title: "Databases & ORM",
    description: "Data storage, management and integration",
    icon: Database,
    skills: ["PostgreSQL", "MySQL", "MongoDB", "Prisma"],
  },
  {
    title: "Tools & Cloud",
    description: "Development workflows and infrastructure",
    icon: Cloud,
    skills: ["AWS", "Nginx", "Git", "GitHub", "Docker", "Cloudinary"],
  },
  {
    title: "Engineering & Testing Tools",
    description: "Automation and engineering utilities",
    icon: Wrench,
    skills: ["Selenium", "OpenCV", "Socket.IO"],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="skills-section">
      <div className="skills-container">
        <motion.div
          className="skills-header"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <p className="section-eyebrow">04 — TECHNICAL SKILLS</p>
          <h2 className="skills-heading">
            My technical <span>toolkit.</span>
          </h2>
          <p className="skills-intro">
            Technologies and tools I use to design, develop, and build reliable
            software applications.
          </p>
        </motion.div>

        <div className="skills-grid">
          {skillCategories.map((category, index) => {
            const Icon = category.icon;

            return (
              <motion.div
                key={category.title}
                className="skill-card"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.45,
                  delay: (index % 2) * 0.1,
                }}
              >
                <div className="skill-card-header">
                  <div className="skill-icon">
                    <Icon size={19} />
                  </div>
                  <div>
                    <h3>{category.title}</h3>
                    <p>{category.description}</p>
                  </div>
                </div>

                <div className="skill-tags">
                  {category.skills.map((skill) => (
                    <span key={skill}>{skill}</span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
