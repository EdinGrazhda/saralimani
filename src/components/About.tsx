import { memo } from "react";
import { motion } from "framer-motion";
import { useInView } from "../hooks/useInView";
import "./About.css";

const stats = [
  { number: "500+", label: "Happy Clients" },
  { number: "3", label: "BB VIP Seasons" },
  { number: "100%", label: "Dedication" },
];

const About = memo(function About() {
  const [ref, inView] = useInView({ threshold: 0.2 });

  return (
    <section id="about" className="about" ref={ref}>
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <p className="section-subtitle">Get to know me</p>
          <h2 className="section-title">
            About <span className="gold-accent">Me</span>
          </h2>
          <div className="section-divider" />
        </motion.div>

        <div className="about__grid">
          <motion.div
            className="about__image-col"
            initial={{ opacity: 0, x: -50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.9, delay: 0.2 }}
          >
            <div className="about__image-wrapper">
              <img
                src="/images/Sara1.jpg"
                alt="Sara Limani - Makeup Artist"
                loading="lazy"
                width={500}
                height={600}
              />
              <div className="about__image-border" />
            </div>
          </motion.div>

          <motion.div
            className="about__text-col"
            initial={{ opacity: 0, x: 50 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.9, delay: 0.3 }}
          >
            <h3 className="about__intro">
              The passion behind every brushstroke
            </h3>
            <p className="about__text">
              I am Sara Limani, a professional makeup artist and beauty
              influencer known for creating elegant, glamorous, and modern
              makeup looks. My passion for the art of makeup has allowed me to
              build a strong presence in the beauty industry, working with a
              wide range of clients and public figures.
            </p>
            <p className="about__text">
              Throughout my career, I have had the opportunity to create makeup
              looks for many well-known personalities and VIP clients. My work
              has also been featured in major media projects, including
              providing makeup for many Albanian VIP participants of the reality
              show Big Brother VIP Kosova. For me, makeup is more than just a
              profession — it is a form of art that enhances natural beauty,
              confidence, and individuality.
            </p>

            <div className="about__stats">
              {stats.map(({ number, label }, i) => (
                <motion.div
                  key={label}
                  className="about__stat"
                  initial={{ opacity: 0, y: 20 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.5 + i * 0.1 }}
                >
                  <span className="about__stat-number">{number}</span>
                  <span className="about__stat-label">{label}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
});

export default About;
