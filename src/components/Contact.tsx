import { memo } from "react";
import { motion } from "framer-motion";
import { useInView } from "../hooks/useInView";
import { Instagram, Mail } from "lucide-react";
import "./Contact.css";

const Contact = memo(function Contact() {
  const [ref, inView] = useInView({ threshold: 0.15 });

  return (
    <section id="contact" className="contact" ref={ref}>
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <p className="section-subtitle">Get in touch</p>
          <h2 className="section-title">
            Contact <span className="gold-accent">Me</span>
          </h2>
          <div className="section-divider" />
        </motion.div>

        <motion.p
          className="contact__intro"
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          Whether it&apos;s your wedding day, a TV appearance, or a special
          celebration, I&apos;d love to be part of your beauty story. Reach out
          through any of the channels below.
        </motion.p>

        <div className="contact__cards">
          <motion.a
            href="mailto:ssaralimanii@gmail.com"
            className="contact__card"
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <div className="contact__card-icon">
              <Mail size={28} strokeWidth={1.3} />
            </div>
            <h3 className="contact__card-title">Email</h3>
            <span className="contact__card-value">ssaralimanii@gmail.com</span>
          </motion.a>

          <motion.a
            href="https://www.instagram.com/saralimani.mua/"
            target="_blank"
            rel="noopener noreferrer"
            className="contact__card"
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.45 }}
          >
            <div className="contact__card-icon">
              <Instagram size={28} strokeWidth={1.3} />
            </div>
            <h3 className="contact__card-title">Instagram</h3>
            <span className="contact__card-value">@saralimani</span>
          </motion.a>

          <motion.a
            href="https://www.tiktok.com/@saralimani0"
            target="_blank"
            rel="noopener noreferrer"
            className="contact__card"
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.6 }}
          >
            <div className="contact__card-icon">
              <svg
                viewBox="0 0 24 24"
                width={28}
                height={28}
                fill="none"
                stroke="currentColor"
                strokeWidth={1.3}
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" />
              </svg>
            </div>
            <h3 className="contact__card-title">TikTok</h3>
            <span className="contact__card-value">@saralimani</span>
          </motion.a>
        </div>
      </div>
    </section>
  );
});

export default Contact;
