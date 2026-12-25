import { motion } from "framer-motion";
import { ArrowRight, Download, Code2 } from "lucide-react";

const technologies = [
  "React",
  "TypeScript",
  "Node.js",
  "NestJS",
  "Python",
  "PostgreSQL",
  "AWS",
];

export default function Hero() {
  return (
    <section id="home" className="hero">
      <div className="hero-container">
        <motion.div
          className="hero-content"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="availability">
            <span className="availability-dot" />
            Software Engineer at Deloitte India
          </div>

          <p className="hero-greeting">Hello, I'm Ayush Verma.</p>

          <h1 className="hero-heading">
            Building
            <br />
            meaningful
            <br />
            <span>digital products.</span>
          </h1>

          <p className="hero-description">
            I build scalable web applications, intelligent developer tools and
            automation solutions. I enjoy solving complex engineering problems
            and turning ideas into practical products.
          </p>

          <div className="hero-actions">
            <a href="#projects" className="primary-button">
              Explore my work <ArrowRight size={17} />
            </a>

            <a href="/resume.pdf" download className="secondary-button">
              <Download size={17} /> Download CV
            </a>
          </div>

          <div className="hero-socials">
            <a
              href="https://github.com/ayush-verma018"
              target="_blank"
              rel="noreferrer"
            >
              GitHub ↗
            </a>

            <a
              href="https://www.linkedin.com/in/ayushverma018/"
              target="_blank"
              rel="noreferrer"
            >
              LinkedIn ↗
            </a>
          </div>
        </motion.div>

        <motion.div
          className="hero-visual"
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, delay: 0.15 }}
        >
          <div className="profile-card">
            <div className="profile-card-header">
              <Code2 size={18} />
              <span>ABOUT THE DEVELOPER</span>
              <span className="profile-card-status">01 / 01</span>
            </div>

            <div className="profile-avatar">AV</div>

            <h2>Ayush Verma</h2>
            <p className="profile-role">Full Stack Software Engineer</p>

            <div className="profile-divider" />

            <p className="technology-label">TECHNOLOGIES I WORK WITH</p>

            <div className="technology-list">
              {technologies.map((tech) => (
                <span key={tech}>{tech}</span>
              ))}
            </div>

            <div className="profile-project">
              <div>
                <span>Currently building</span>
                <strong>DevPilot</strong>
              </div>
              <span className="project-indicator">●</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
