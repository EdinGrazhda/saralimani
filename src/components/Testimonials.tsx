import { memo } from "react";
import { motion } from "framer-motion";
import { useInView } from "../hooks/useInView";
import { Quote } from "lucide-react";
import "./Testimonials.css";

const testimonials = [
  {
    name: "Aurora Limani",
    role: "TV Personality",
    image: "/images/AuroraLimani.jpg",
    text: "Sara is a true artist. Every time I sit in her chair, I know I'm going to look and feel absolutely incredible. She understands faces like no one else.",
  },
  {
    name: "Blerta Parduzi",
    role: "VIP / Public Figure",
    image: "/images/BlertaParduzi.jpg",
    text: "Working with Sara for Big Brother VIP was an amazing experience. She has this gift of making you feel like the most beautiful version of yourself.",
  },
  {
    name: "Blinera Hysenaj",
    role: "Model & Influencer",
    image: "/images/BlineraHysenaj.jpg",
    text: "From editorial shoots to everyday glam, Sara's versatility is unmatched. She's not just a makeup artist — she's a confidence creator.",
  },
];

const Testimonials = memo(function Testimonials() {
  const [ref, inView] = useInView({ threshold: 0.15 });

  return (
    <section id="testimonials" className="testimonials" ref={ref}>
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <p className="section-subtitle">Kind words</p>
          <h2 className="section-title">
            What They <span className="gold-accent">Say</span>
          </h2>
          <div className="section-divider" />
        </motion.div>

        <div className="testimonials__grid">
          {testimonials.map(({ name, role, image, text }, i) => (
            <motion.div
              key={name}
              className="testimonials__card"
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.2 * i }}
            >
              <Quote
                className="testimonials__quote-icon"
                size={32}
                strokeWidth={1}
              />
              <p className="testimonials__text">{text}</p>
              <div className="testimonials__author">
                <img
                  src={image}
                  alt={name}
                  className="testimonials__avatar"
                  loading="lazy"
                  width={56}
                  height={56}
                />
                <div>
                  <h4 className="testimonials__name">{name}</h4>
                  <span className="testimonials__role">{role}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
});

export default Testimonials;
