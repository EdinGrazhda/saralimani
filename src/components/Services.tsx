import { memo } from "react";
import { motion } from "framer-motion";
import { useInView } from "../hooks/useInView";
import { Sparkles, Crown, Heart, Star, Palette, Gem } from "lucide-react";
import "./Services.css";

const services = [
  {
    icon: Crown,
    title: "VIP & Celebrity",
    description:
      "I provide exclusive makeup for TV personalities, Big Brother VIP Kosova stars, and high-profile events.",
  },
  {
    icon: Heart,
    title: "Bridal Makeup",
    description:
      "I create timeless bridal looks designed to last throughout your special day, blending elegance with emotion.",
  },
  {
    icon: Sparkles,
    title: "Glam & Editorial",
    description:
      "I craft bold, creative looks for photoshoots, magazines, and fashion editorials that push boundaries.",
  },
  {
    icon: Star,
    title: "Red Carpet",
    description:
      "I deliver show-stopping glamour for premieres, galas, and award ceremonies that command attention.",
  },
  {
    icon: Palette,
    title: "Special Occasions",
    description:
      "From birthday celebrations to engagements and milestone events — I make sure you're always camera-ready.",
  },
  {
    icon: Gem,
    title: "Masterclass",
    description:
      "I offer one-on-one tutorials and group workshops to help you elevate your own makeup skills and confidence.",
  },
];

const Services = memo(function Services() {
  const [ref, inView] = useInView({ threshold: 0.1 });

  return (
    <section id="services" className="services" ref={ref}>
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <p className="section-subtitle">What I offer</p>
          <h2 className="section-title">
            My <span className="gold-accent">Services</span>
          </h2>
          <div className="section-divider" />
        </motion.div>

        <div className="services__grid">
          {services.map(({ icon: Icon, title, description }, i) => (
            <motion.div
              key={title}
              className="services__card"
              initial={{ opacity: 0, y: 30 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.15 * i }}
            >
              <div className="services__icon">
                <Icon size={28} strokeWidth={1.3} />
              </div>
              <h3 className="services__card-title">{title}</h3>
              <p className="services__card-text">{description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
});

export default Services;
