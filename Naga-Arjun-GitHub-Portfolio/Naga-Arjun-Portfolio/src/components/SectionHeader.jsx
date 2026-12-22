import { motion } from 'framer-motion';

export function SectionHeader({ tag, heading, headingId }) {
  return (
    <motion.div
      className="section-header"
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.35 }}
      transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
    >
      <span className="section-tag">{tag}</span>
      <h2 id={headingId} className="section-title">
        {heading}
      </h2>
    </motion.div>
  );
}
