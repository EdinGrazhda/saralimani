import { memo } from "react";
import { Instagram, Mail, ArrowUp } from "lucide-react";
import "./Footer.css";

const Footer = memo(function Footer() {
  const scrollTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer__inner">
          <div className="footer__brand">
            <img
              src="/images/Sara Limani logo with lemon illustration.png"
              alt="Sara Limani"
              className="footer__logo"
              loading="lazy"
              width={120}
              height={43}
            />
            <p className="footer__tagline">
              Professional makeup artist &amp; beauty influencer — where beauty
              meets artistry.
            </p>
          </div>

          <div className="footer__links">
            <h4>Quick Links</h4>
            <ul>
              {["Home", "About", "Services", "Portfolio", "Contact"].map(
                (l) => (
                  <li key={l}>
                    <a
                      href={`#${l.toLowerCase()}`}
                      onClick={(e) => {
                        e.preventDefault();
                        document
                          .querySelector(`#${l.toLowerCase()}`)
                          ?.scrollIntoView({ behavior: "smooth" });
                      }}
                    >
                      {l}
                    </a>
                  </li>
                ),
              )}
            </ul>
          </div>

          <div className="footer__social">
            <h4>Follow Me</h4>
            <div className="footer__social-links">
              <a
                href="https://www.instagram.com/saralimani.mua/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
              >
                <Instagram size={20} strokeWidth={1.5} />
              </a>
              <a href="mailto:ssaralimanii@gmail.com" aria-label="Email">
                <Mail size={20} strokeWidth={1.5} />
              </a>
            </div>
          </div>
        </div>

        <div className="footer__bottom">
          <p>
            &copy; {new Date().getFullYear()} Sara Limani. All rights reserved.
          </p>
          <button
            onClick={scrollTop}
            className="footer__top-btn"
            aria-label="Back to top"
          >
            <ArrowUp size={18} strokeWidth={1.5} />
          </button>
        </div>
      </div>
    </footer>
  );
});

export default Footer;
