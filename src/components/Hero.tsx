import { memo } from "react";
import { motion } from "framer-motion";
import "./Hero.css";

const Hero = memo(function Hero() {
  return (
    <section id="home" className="hero">
      {/* Animated background particles */}
      <div className="hero__particles">
        {Array.from({ length: 6 }).map((_, i) => (
          <span key={i} className={`hero__particle hero__particle--${i + 1}`} />
        ))}
      </div>

      {/* Content */}
      <div className="hero__content container">
        <motion.p
          className="hero__overtitle"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.8 }}
        >
          Professional Makeup Artist
        </motion.p>

        <motion.div
          className="hero__title-wrapper"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7, duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        >
          {/* Sara + Lemon row */}
          <div className="hero__name-row">
            <h1 className="hero__title">
              Sara
              <span className="hero__lemon-inline">
                <motion.div
                  initial={{ scale: 0, rotate: -180 }}
                  animate={{ scale: 1, rotate: 0 }}
                  transition={{
                    duration: 1.2,
                    ease: [0.22, 1, 0.36, 1],
                    delay: 0.3,
                  }}
                >
                  <svg
                    viewBox="0 0 200 200"
                    className="hero__lemon-svg"
                    aria-hidden="true"
                  >
                    <defs>
                      <radialGradient id="lemonGrad" cx="40%" cy="35%">
                        <stop offset="0%" stopColor="#ffe566" />
                        <stop offset="60%" stopColor="#f4c430" />
                        <stop offset="100%" stopColor="#d4a810" />
                      </radialGradient>
                      <radialGradient id="leafGrad" cx="30%" cy="30%">
                        <stop offset="0%" stopColor="#5cb85c" />
                        <stop offset="100%" stopColor="#2d7a2d" />
                      </radialGradient>
                      <filter id="lemonGlow">
                        <feGaussianBlur stdDeviation="2" result="blur" />
                        <feMerge>
                          <feMergeNode in="blur" />
                          <feMergeNode in="SourceGraphic" />
                        </feMerge>
                      </filter>
                    </defs>

                    {/* Leaves */}
                    <motion.ellipse
                      cx="130"
                      cy="52"
                      rx="26"
                      ry="12"
                      fill="url(#leafGrad)"
                      transform="rotate(-35 130 52)"
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ delay: 1.2, duration: 0.6 }}
                    />
                    <motion.ellipse
                      cx="145"
                      cy="60"
                      rx="22"
                      ry="10"
                      fill="url(#leafGrad)"
                      transform="rotate(-10 145 60)"
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ delay: 1.3, duration: 0.6 }}
                    />
                    <motion.line
                      x1="115"
                      y1="58"
                      x2="142"
                      y2="46"
                      stroke="#3d8a3d"
                      strokeWidth="1.2"
                      initial={{ pathLength: 0 }}
                      animate={{ pathLength: 1 }}
                      transition={{ delay: 1.4, duration: 0.5 }}
                    />

                    {/* Lemon body */}
                    <ellipse
                      cx="100"
                      cy="108"
                      rx="52"
                      ry="48"
                      fill="url(#lemonGrad)"
                      filter="url(#lemonGlow)"
                      transform="rotate(-10 100 108)"
                    />

                    {/* Texture dots */}
                    <circle
                      cx="82"
                      cy="98"
                      r="0.8"
                      fill="#d4a810"
                      opacity="0.3"
                    />
                    <circle
                      cx="108"
                      cy="93"
                      r="0.8"
                      fill="#d4a810"
                      opacity="0.25"
                    />
                    <circle
                      cx="95"
                      cy="118"
                      r="1"
                      fill="#d4a810"
                      opacity="0.3"
                    />
                    <circle
                      cx="112"
                      cy="112"
                      r="0.7"
                      fill="#d4a810"
                      opacity="0.25"
                    />

                    {/* Sparkles */}
                    <motion.g
                      initial={{ opacity: 0, scale: 0 }}
                      animate={{
                        opacity: [0, 1, 0.6, 1],
                        scale: [0, 1.2, 0.9, 1],
                      }}
                      transition={{
                        delay: 1.5,
                        duration: 1.5,
                        repeat: Infinity,
                        repeatDelay: 3,
                      }}
                    >
                      <polygon
                        points="160,55 162,50 164,55 162,60"
                        fill="#f4c430"
                        opacity="0.9"
                      />
                      <polygon
                        points="155,40 156,37 157,40 156,43"
                        fill="#ffe566"
                        opacity="0.7"
                      />
                    </motion.g>
                  </svg>
                </motion.div>
              </span>
            </h1>
          </div>

          {/* — LIMANI — line */}
          <div className="hero__surname-row">
            <span className="hero__surname-line" />
            <span className="hero__surname">Limani</span>
            <span className="hero__surname-line" />
          </div>
        </motion.div>

        <motion.p
          className="hero__subtitle"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.0, duration: 0.8 }}
        >
          Makeup Artist &amp; Beauty Influencer
        </motion.p>

        <motion.p
          className="hero__tagline"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.4, duration: 1 }}
        >
          Enhancing natural beauty, confidence &amp; individuality
        </motion.p>

        <motion.div
          className="hero__cta"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.8, duration: 0.8 }}
        >
          <a
            href="#portfolio"
            className="btn btn--primary"
            onClick={(e) => {
              e.preventDefault();
              document
                .querySelector("#portfolio")
                ?.scrollIntoView({ behavior: "smooth" });
            }}
          >
            View My Work
          </a>
          <a
            href="#contact"
            className="btn btn--outline"
            onClick={(e) => {
              e.preventDefault();
              document
                .querySelector("#contact")
                ?.scrollIntoView({ behavior: "smooth" });
            }}
          >
            Book Now
          </a>
        </motion.div>
      </div>
    </section>
  );
});

export default Hero;
