import { motion } from "framer-motion";
import { ArrowUpRight, Mail } from "lucide-react";

const contactLinks = [
  {
    label: "GitHub",
    value: "Explore my repositories",
    href: "https://github.com/ayush-verma018",
  },
  {
    label: "LinkedIn",
    value: "Connect professionally",
    href: "https://www.linkedin.com/in/ayushverma018/",
  },
];

export default function Contact() {
  return (
    <section id="contact" className="contact-section">
      <div className="contact-container">
        <motion.div
          className="contact-content"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <p className="section-eyebrow">07 — GET IN TOUCH</p>

          <h2 className="contact-heading">
            Have a project or opportunity
            <br />
            <span>in mind?</span>
          </h2>

          <p className="contact-description">
            I'm always open to discussing interesting engineering challenges,
            collaboration opportunities, and new roles. Feel free to reach out.
          </p>

          <a
            href="mailto:vayush1806@gmail.com"
            className="contact-email-button"
          >
            <Mail size={18} />
            Get in touch
            <ArrowUpRight size={17} />
          </a>
        </motion.div>

        <motion.div
          className="contact-links"
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.15 }}
        >
          <p className="contact-links-label">FIND ME ONLINE</p>

          {contactLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target="_blank"
              rel="noreferrer"
              className="contact-link-card"
            >
              <div className="contact-link-content">
                <h3>{link.label} ↗</h3>
                <p>{link.value}</p>
              </div>
            </a>
          ))}
        </motion.div>
      </div>

      <footer className="portfolio-footer">
        <div className="footer-inner">
          <a href="#home" className="footer-logo">
            ayush<span>.</span>
          </a>

          <p>Designed & built with care.</p>

          <a href="#home" className="back-to-top">
            Back to top ↑
          </a>
        </div>
      </footer>
    </section>
  );
}
