import { motion } from "framer-motion";
import { ArrowUpRight, ExternalLink, Code2 } from "lucide-react";

const projects = [
  {
    number: "01",
    name: "DevPilot",
    category: "Developer Intelligence Platform",
    description:
      "A full-stack developer intelligence platform that analyzes GitHub repositories and provides insights into technology stacks, project architecture, and code quality.",
    technologies: ["React", "TypeScript", "NestJS", "PostgreSQL", "GitHub API"],
    status: "In Development",
    featured: true,
    github: "https://github.com/ayush-verma018",
    demo: "",
  },
  {
    number: "02",
    name: "StayHUB",
    category: "Accommodation Booking Platform",
    description:
      "A full-stack accommodation booking application featuring user registration, JWT authentication, cookie-based sessions, and image storage.",
    technologies: [
      "React",
      "Tailwind CSS",
      "Node.js",
      "Express",
      "MongoDB",
      "Cloudinary",
    ],
    status: "Live",
    featured: true,
    github: "https://github.com/ayush-verma018/StayHUB",
    demo: "https://stayhub-frontend.onrender.com",
  },
  {
    number: "03",
    name: "Langoor",
    category: "Language Learning & Translation",
    description:
      "A language learning and translation website designed to help users explore languages, translate content, and learn pronunciations.",
    technologies: ["JavaScript", "HTML", "CSS"],
    status: "Live",
    featured: false,
    github: "https://github.com/ayush-verma018/Langoor",
    demo: "https://cozy-raindrop-a604a7.netlify.app",
  },
  {
    number: "04",
    name: "Membo",
    category: "Interactive Memory Card Game",
    description:
      "A browser-based memory card game inspired by the classic childhood game, built with interactive gameplay and simple web technologies.",
    technologies: ["JavaScript", "HTML", "CSS"],
    status: "Live",
    featured: false,
    github: "https://github.com/ayush-verma018/Membo",
    demo: "https://dapper-cucurucho-17be2f.netlify.app/",
  },
  {
    number: "05",
    name: "ATM Simulation",
    category: "Java Desktop Application",
    description:
      "A desktop-based ATM simulation developed using Java Swing and AWT, applying object-oriented programming concepts.",
    technologies: ["Java", "Swing", "AWT", "OOP"],
    status: "College Project",
    featured: false,
    github: "https://github.com/ayush-verma018/ATM-Simulation-Java",
    demo: "",
  },
];

function ProjectCard({ project }: { project: (typeof projects)[number] }) {
  return (
    <motion.article
      className={`project-card ${project.featured ? "project-card-featured" : ""}`}
      initial={{ opacity: 0, y: 25 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
    >
      <div className="project-card-top">
        <span className="project-number">{project.number}</span>
        <span className="project-status">{project.status}</span>
      </div>

      <div className="project-card-content">
        <p className="project-category">{project.category}</p>
        <h3>{project.name}</h3>
        <p className="project-description">{project.description}</p>
      </div>

      <div className="project-tags">
        {project.technologies.map((technology) => (
          <span key={technology}>{technology}</span>
        ))}
      </div>

      <div className="project-card-footer">
        <div className="project-links">
          {project.github && (
            <a href={project.github} target="_blank" rel="noreferrer">
              GitHub ↗
            </a>
          )}

          {project.demo && (
            <a
              href={project.demo}
              target="_blank"
              rel="noreferrer"
              aria-label={`${project.name} live demo`}
            >
              <ExternalLink size={17} />
            </a>
          )}
        </div>
      </div>
    </motion.article>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="projects-section">
      <div className="projects-container">
        <motion.div
          className="projects-header"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <p className="section-eyebrow">03 — SELECTED WORK</p>
          <h2 className="projects-heading">
            Things I've <span>built.</span>
          </h2>
          <p className="projects-intro">
            A collection of personal projects and experiments where I've
            explored ideas, solved problems, and built practical software.
          </p>
        </motion.div>

        <div className="projects-grid">
          {projects.map((project) => (
            <ProjectCard key={project.number} project={project} />
          ))}
        </div>

        <div className="projects-bottom">
          <Code2 size={17} />
          <p>More experiments and code on my GitHub.</p>
          <a
            href="https://github.com/ayush-verma018"
            target="_blank"
            rel="noreferrer"
          >
            Explore GitHub <ArrowUpRight size={15} />
          </a>
        </div>
      </div>
    </section>
  );
}
