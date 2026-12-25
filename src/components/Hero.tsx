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

const textVariants = {
  hidden: { opacity: 0, y: 18 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.55,
      ease: "easeOut" as const,
    },
  },
};

export default function Hero() {
  return (
    <section id="home" className="hero">
      <div className="hero-container">
        <motion.div
          className="hero-content"
          initial="hidden"
          animate="visible"
          transition={{
            staggerChildren: 0.12,
            delayChildren: 0.1,
          }}
        >
          <motion.div variants={textVariants} className="availability">
            <motion.span
              className="availability-dot"
              animate={{
                scale: [1, 1.2, 1],
                opacity: [1, 0.7, 1],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />
            Software Engineer at Deloitte India
          </motion.div>

          <motion.p variants={textVariants} className="hero-greeting">
            Hello, I'm Ayush Verma.
          </motion.p>

          <motion.h1 variants={textVariants} className="hero-heading">
            Building
            <br />
            meaningful
            <br />
            <span>digital products.</span>
          </motion.h1>

          <motion.p variants={textVariants} className="hero-description">
            I build scalable web applications, intuitive user interfaces and
            developer tools. I enjoy solving complex engineering problems and
            turning ideas into practical products.
          </motion.p>

          <motion.div variants={textVariants} className="hero-actions">
            <a href="#projects" className="primary-button">
              Explore my work <ArrowRight size={17} />
            </a>

            <a href="/Resume.pdf" download className="secondary-button">
              <Download size={17} /> Download CV
            </a>
          </motion.div>

          <motion.div variants={textVariants} className="hero-socials">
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
          </motion.div>
        </motion.div>

        <motion.div
          className="hero-visual"
          initial={{ opacity: 0, x: 30, scale: 0.97 }}
          animate={{ opacity: 1, x: 0, scale: 1 }}
          transition={{
            duration: 0.75,
            delay: 0.35,
            ease: "easeOut",
          }}
        >
          <div className="profile-card">
            <div className="profile-card-header">
              <Code2 size={18} />
              <span>ABOUT THE DEVELOPER</span>
              <span className="profile-card-status">01 / 01</span>
            </div>

            <div className="profile-avatar">
              <img src="/beach_ayush.jpeg" alt="Ayush Verma" />
            </div>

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
