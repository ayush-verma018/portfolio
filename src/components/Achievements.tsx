import { motion } from "framer-motion";
import { Trophy, GraduationCap, Handshake, BookOpen } from "lucide-react";

const achievements = [
  {
    icon: Trophy,
    title: "RMO Qualifier",
    subtitle: "Regional Mathematical Olympiad",
    description:
      "Qualified for the Regional Mathematical Olympiad, demonstrating strong mathematical reasoning and problem-solving ability.",
    type: "Academic",
  },
  {
    icon: GraduationCap,
    title: "JEE — 96.7 Percentile",
    subtitle: "Joint Entrance Examination",
    description:
      "Achieved a 96.7 percentile in JEE, reflecting a strong foundation in mathematics, science, and analytical thinking.",
    type: "Academic",
  },
];

const leadership = [
  {
    icon: Handshake,
    role: "Sponsorship Lead",
    organization: "College Fest Council",
    description:
      "Served as an active member of the college fest council, leading sponsorship-related activities and contributing to the successful execution of college events.",
  },
  {
    icon: BookOpen,
    role: "Coordinator Head",
    organization: "Literary Committee",
    description:
      "Led literary committee activities, contributed to publishing the college magazine, and coordinated various events and college fests.",
  },
];

export default function Achievements() {
  return (
    <section id="achievements" className="achievements-section">
      <div className="achievements-container">
        <motion.div
          className="achievements-header"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <p className="section-eyebrow">05 — BEYOND ENGINEERING</p>
          <h2 className="achievements-heading">
            Achievements & <span>leadership.</span>
          </h2>
          <p className="achievements-intro">
            A glimpse into my academic journey, problem-solving achievements,
            and experiences beyond the classroom.
          </p>
        </motion.div>

        <div className="achievement-content">
          <div className="achievement-column">
            <h3 className="achievement-column-title">Academic achievements</h3>

            <div className="achievement-cards">
              {achievements.map((item, index) => {
                const Icon = item.icon;

                return (
                  <motion.div
                    key={item.title}
                    className="achievement-card"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.45, delay: index * 0.1 }}
                  >
                    <div className="achievement-icon">
                      <Icon size={21} />
                    </div>

                    <div className="achievement-card-content">
                      <span className="achievement-type">{item.type}</span>
                      <h4>{item.title}</h4>
                      <p className="achievement-subtitle">{item.subtitle}</p>
                      <p className="achievement-description">
                        {item.description}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>

          <div className="achievement-column">
            <h3 className="achievement-column-title">
              Leadership & activities
            </h3>

            <div className="achievement-cards">
              {leadership.map((item, index) => {
                const Icon = item.icon;

                return (
                  <motion.div
                    key={item.role}
                    className="achievement-card"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.45, delay: index * 0.1 }}
                  >
                    <div className="achievement-icon">
                      <Icon size={21} />
                    </div>

                    <div className="achievement-card-content">
                      <span className="achievement-type">Leadership</span>
                      <h4>{item.role}</h4>
                      <p className="achievement-subtitle">
                        {item.organization}
                      </p>
                      <p className="achievement-description">
                        {item.description}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
