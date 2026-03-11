import { memo, useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useInView } from "../hooks/useInView";
import { X } from "lucide-react";
import "./Portfolio.css";

const portfolioItems = [
  {
    src: "/images/Sara2.jpg",
    alt: "Sara Limani glam makeup look",
    category: "Glamour",
  },
  {
    src: "/images/AuroraLimani.jpg",
    alt: "Aurora Limani - VIP Makeup by Sara",
    category: "VIP",
  },
  {
    src: "/images/BlertaParduzi.jpg",
    alt: "Blerta Parduzi - VIP Makeup by Sara",
    category: "VIP",
  },
  {
    src: "/images/BlineraHysenaj.jpg",
    alt: "Blinera Hysenaj - VIP Makeup by Sara",
    category: "VIP",
  },
  {
    src: "/images/1.jpg",
    alt: "VIP Makeup by Sara Limani",
    category: "VIP",
  },
  {
    src: "/images/florinaim.jpg",
    alt: "VIP Makeup by Sara Limani",
    category: "VIP",
  },
];

const Portfolio = memo(function Portfolio() {
  const [ref, inView] = useInView({ threshold: 0.1 });
  const [lightbox, setLightbox] = useState<number | null>(null);

  const openLightbox = useCallback((index: number) => setLightbox(index), []);
  const closeLightbox = useCallback(() => setLightbox(null), []);

  return (
    <section id="portfolio" className="portfolio" ref={ref}>
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
        >
          <p className="section-subtitle">My Work</p>
          <h2 className="section-title">
            The <span className="gold-accent">Portfolio</span>
          </h2>
          <div className="section-divider" />
        </motion.div>

        <div className="portfolio__grid">
          {portfolioItems.map(({ src, alt, category }, i) => (
            <motion.div
              key={src}
              className={`portfolio__item portfolio__item--${i + 1}`}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.6, delay: 0.1 * i }}
              onClick={() => openLightbox(i)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => e.key === "Enter" && openLightbox(i)}
            >
              <img
                src={src}
                alt={alt}
                loading="lazy"
                width={600}
                height={400}
              />
              <div className="portfolio__overlay">
                <span className="portfolio__category">{category}</span>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      <AnimatePresence>
        {lightbox !== null && (
          <motion.div
            className="portfolio__lightbox"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeLightbox}
          >
            <button
              className="portfolio__lightbox-close"
              onClick={closeLightbox}
              aria-label="Close"
            >
              <X size={32} />
            </button>
            <motion.img
              src={portfolioItems[lightbox].src}
              alt={portfolioItems[lightbox].alt}
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              transition={{ duration: 0.3 }}
              onClick={(e) => e.stopPropagation()}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
});

export default Portfolio;
