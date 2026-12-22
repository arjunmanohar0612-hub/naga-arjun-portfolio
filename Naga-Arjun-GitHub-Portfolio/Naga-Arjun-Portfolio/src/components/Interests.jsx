import { motion } from 'framer-motion';
import { INTERESTS_DATA } from '../data/portfolio';
import { SectionHeader } from './SectionHeader';
import { NeuralIcon, ShieldIcon, TerminalIcon } from './Icons';
import './Interests.css';

const ICON_MAP = {
  shield: ShieldIcon,
  neural: NeuralIcon,
  terminal: TerminalIcon,
};

const gridVariants = {
  hidden: {},
  visible: {
    transition: {
      staggerChildren: 0.14,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.68, ease: [0.22, 1, 0.36, 1] },
  },
};

export function Interests() {
  const handlePointerMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--mx', `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty('--my', `${e.clientY - rect.top}px`);
  };

  return (
    <section
      id="interests"
      className="section-shell"
      aria-labelledby="interests-heading"
      tabIndex={-1}
    >
      <div className="container">
        <SectionHeader
          tag={INTERESTS_DATA.tag}
          heading={INTERESTS_DATA.heading}
          headingId="interests-heading"
        />

        <motion.ul
          className="interests-grid"
          variants={gridVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
        >
          {INTERESTS_DATA.cards.map((card) => {
            const Icon = ICON_MAP[card.icon] ?? TerminalIcon;
            return (
              <motion.li
                key={card.id}
                className="interest-card-wrap"
                variants={cardVariants}
              >
                <article
                  className="interest-card"
                  onPointerMove={handlePointerMove}
                >
                  <div className="interest-card-spotlight" aria-hidden="true" />
                  <div className="interest-card-top">
                    <span className="interest-card-index">{card.index}</span>
                    <div className="interest-icon-box">
                      <Icon />
                    </div>
                  </div>

                  <div className="interest-card-body">
                    <h3 className="interest-card-title">{card.title}</h3>
                    <p className="interest-card-desc">{card.description}</p>
                  </div>

                  <ul className="interest-tags" aria-label={`${card.title} topics`}>
                    {card.tags.map((tag) => (
                      <li key={tag} className="interest-tag">
                        {tag}
                      </li>
                    ))}
                  </ul>
                </article>
              </motion.li>
            );
          })}
        </motion.ul>
      </div>
    </section>
  );
}
