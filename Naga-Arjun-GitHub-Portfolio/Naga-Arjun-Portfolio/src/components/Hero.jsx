import { motion, useReducedMotion } from 'framer-motion';
import { PERSONAL_INFO } from '../data/portfolio';
import { GlitchText } from './GlitchText';
import { OrbitalGraphic } from './OrbitalGraphic';
import { ArrowRightIcon } from './Icons';
import './Hero.css';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
      delayChildren: 0.15,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 26 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.72, ease: [0.22, 1, 0.36, 1] },
  },
};

export function Hero() {
  const prefersReducedMotion = useReducedMotion();

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({
        behavior: prefersReducedMotion ? 'auto' : 'smooth',
        block: 'start',
      });
    }
  };

  return (
    <section id="hero" className="hero-section" aria-labelledby="hero-heading">
      <div className="container hero-grid">
        <motion.div
          className="hero-content"
          variants={containerVariants}
          initial={prefersReducedMotion ? 'visible' : 'hidden'}
          animate="visible"
        >
          <motion.p className="hero-kicker" variants={itemVariants}>
            <span className="hero-kicker-dot" aria-hidden="true" />
            <span>{PERSONAL_INFO.shortTag}</span>
          </motion.p>

          <motion.div className="hero-title-block" variants={itemVariants}>
            <GlitchText
              as="h1"
              text={PERSONAL_INFO.firstName}
              className="hero-title"
            />
            <span id="hero-heading" className="visually-hidden">
              Naga Arjun M — Cybersecurity Student Portfolio
            </span>
          </motion.div>

          <motion.p className="hero-subtitle" variants={itemVariants}>
            {PERSONAL_INFO.subheading}
          </motion.p>

          <motion.p className="hero-description" variants={itemVariants}>
            {PERSONAL_INFO.description}
          </motion.p>

          <motion.div className="hero-cta-group" variants={itemVariants}>
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => scrollToSection('about')}
            >
              <span>Explore Portfolio</span>
              <ArrowRightIcon />
            </button>
            <button
              type="button"
              className="btn btn-ghost"
              onClick={() => scrollToSection('contact')}
            >
              <span>Contact</span>
            </button>
          </motion.div>
        </motion.div>

        <div className="hero-visual">
          <OrbitalGraphic />
        </div>
      </div>

      <motion.a
        href="#about"
        className="scroll-indicator"
        aria-label="Scroll to About section"
        onClick={(e) => {
          e.preventDefault();
          scrollToSection('about');
        }}
        initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, delay: 0.65, ease: [0.22, 1, 0.36, 1] }}
      >
        <span className="scroll-indicator-label">SCROLL</span>
        <span className="scroll-indicator-track" aria-hidden="true">
          <span className="scroll-indicator-pulse" />
        </span>
      </motion.a>
    </section>
  );
}
