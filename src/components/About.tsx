import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

const highlights = [
  {
    number: "01",
    title: "Full-stack engineering",
    description:
      "Building web applications and backend services with a focus on maintainability, performance and practical architecture.",
  },
  {
    number: "02",
    title: "Mathematical problem solving",
    description:
      "An RMO qualifier with a strong foundation in mathematics and analytical thinking, developed through competitive examinations like RMO and JEE.",
  },
  {
    number: "03",
    title: "Product mindset",
    description:
      "Taking ownership of features from understanding requirements to implementation and delivery.",
  },
];

export default function About() {
  return (
    <section id="about" className="about-section">
      <div className="about-container">
        <motion.div
          className="about-intro"
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <p className="section-eyebrow">01 — ABOUT ME</p>

          <h2 className="about-heading">
            Engineering ideas
            <br />
            into <span>real solutions.</span>
          </h2>

          {/* <p className="about-description">
            I'm a Software Engineer at Deloitte India with a background in
            Computer and Communication Engineering from LNMIIT Jaipur. I enjoy
            working across the stack — from building intuitive user interfaces
            and backend services to developing automation tools that solve real
            engineering problems. I'm particularly interested in system design,
            developer productivity and building products that make complex tasks
            simpler.
          </p> */}
          <p className="about-description">
            I'm a Software Engineer at Deloitte India and a Computer and
            Communication Engineering graduate from LNMIIT Jaipur. My primary
            interests lie in full-stack and frontend development. I enjoy
            building intuitive user interfaces, developing scalable backend
            services, and turning product requirements into reliable software.
            Having qualified for RMO and developed a strong foundation through
            examinations like JEE(96.7 percentile), I bring an analytical
            approach to problem-solving and enjoy tackling challenging
            engineering problems.
          </p>

          <a href="#experience" className="about-link">
            Explore my experience <ArrowUpRight size={17} />
          </a>
        </motion.div>

        <motion.div
          className="about-highlights"
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.15 }}
        >
          <div className="about-details">
            <div>
              <span>EDUCATION</span>
              <strong>LNMIIT, Jaipur</strong>
              <p>B.Tech. — Computer and Communication Engineering</p>
            </div>

            <div>
              <span>CURRENTLY</span>
              <strong>Software Engineer</strong>
              <p>Deloitte India</p>
            </div>
          </div>

          <div className="about-highlight-list">
            {highlights.map((item) => (
              <div className="about-highlight" key={item.number}>
                <span className="highlight-number">{item.number}</span>

                <div>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>

                <ArrowUpRight className="highlight-arrow" size={19} />
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
