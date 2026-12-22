import { motion } from 'framer-motion';
import { ABOUT_DATA } from '../data/portfolio';
import { SectionHeader } from './SectionHeader';
import './About.css';

const gridVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.12,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 22 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.62, ease: [0.22, 1, 0.36, 1] },
  },
};

export function About() {
  return (
    <section
      id="about"
      className="section-shell"
      aria-labelledby="about-heading"
      tabIndex={-1}
    >
      <div className="container">
        <SectionHeader
          tag={ABOUT_DATA.tag}
          heading={ABOUT_DATA.heading}
          headingId="about-heading"
        />

        <div className="about-layout">
          <motion.div
            className="about-narrative"
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.68, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="about-lead">{ABOUT_DATA.lead}</p>
            <p className="about-body">{ABOUT_DATA.body}</p>
          </motion.div>

          <motion.dl
            className="about-blocks"
            variants={gridVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.25 }}
          >
            {ABOUT_DATA.blocks.map((block) => (
              <motion.div
                key={block.label}
                className="about-block-card"
                variants={cardVariants}
              >
                <span className="about-block-code" aria-hidden="true">
                  {block.code}
                </span>
                <dt className="about-block-label">{block.label}</dt>
                <dd className="about-block-value">
                  {block.value}
                  {block.detail && (
                    <span className="about-block-detail">{block.detail}</span>
                  )}
                </dd>
              </motion.div>
            ))}
          </motion.dl>
        </div>
      </div>
    </section>
  );
}
