import { MotionConfig } from 'framer-motion';
import { BootSequence } from './components/BootSequence';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Interests } from './components/Interests';
import { Certificates } from './components/Certificates';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="app-shell">
        <a href="#main-content" className="skip-link visually-hidden">
          Skip to main content
        </a>

        {/* Ambient architectural cyber backdrop */}
        <div className="cyber-grid-bg" aria-hidden="true" />
        <div className="cyber-grid-fine" aria-hidden="true" />
        <div className="ambient-glow" aria-hidden="true" />
        <div className="scanline-overlay" aria-hidden="true" />

        <BootSequence />
        <Navbar />

        <main id="main-content" className="site-main" style={{ position: 'relative', zIndex: 2 }}>
          <Hero />
          <About />
          <Interests />
          <Certificates />
          <Contact />
        </main>

        <Footer />
      </div>
    </MotionConfig>
  );
}

export default App;
