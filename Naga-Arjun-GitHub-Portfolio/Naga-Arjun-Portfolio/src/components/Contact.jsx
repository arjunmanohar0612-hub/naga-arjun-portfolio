import { useState } from 'react';
import { motion } from 'framer-motion';
import { CONTACT_DATA } from '../data/portfolio';
import { SectionHeader } from './SectionHeader';
import {
  ArrowRightIcon,
  CheckIcon,
  CopyIcon,
  GithubIcon,
  LinkedinIcon,
  MailIcon,
} from './Icons';
import './Contact.css';

const LINK_ICONS = {
  github: GithubIcon,
  linkedin: LinkedinIcon,
};

export function Contact() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_DATA.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      // Fallback: ignore if clipboard access is blocked
    }
  };

  return (
    <section
      id="contact"
      className="section-shell contact-section"
      aria-labelledby="contact-heading"
      tabIndex={-1}
    >
      <div className="container">
        <div className="contact-panel parallax-drift">
          <SectionHeader
            tag={CONTACT_DATA.tag}
            heading={CONTACT_DATA.heading}
            headingId="contact-heading"
          />

          <motion.div
            className="contact-content"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="contact-text">{CONTACT_DATA.text}</p>

            <div className="contact-actions">
              <div className="email-action-group">
                <a
                  href={`mailto:${CONTACT_DATA.email}`}
                  className="btn btn-primary"
                >
                  <MailIcon />
                  <span>Send Email</span>
                  <ArrowRightIcon />
                </a>

                <button
                  type="button"
                  className="btn btn-ghost copy-btn"
                  onClick={handleCopyEmail}
                  aria-label={
                    copied
                      ? 'Email address copied to clipboard'
                      : `Copy email address ${CONTACT_DATA.email}`
                  }
                >
                  {copied ? <CheckIcon /> : <CopyIcon />}
                  <span>{copied ? 'Copied' : CONTACT_DATA.email}</span>
                </button>
              </div>

              <span className="visually-hidden" role="status" aria-live="polite">
                {copied ? 'Email address copied to clipboard.' : ''}
              </span>
            </div>

            <ul className="social-links" aria-label="External profiles">
              {CONTACT_DATA.links.map((link) => {
                const Icon = LINK_ICONS[link.id] ?? GithubIcon;
                return (
                  <li key={link.id}>
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="social-card"
                    >
                      <div className="social-card-left">
                        <span className="social-icon">
                          <Icon />
                        </span>
                        <div className="social-meta">
                          <span className="social-label">{link.label}</span>
                          <span className="social-handle">{link.handle}</span>
                        </div>
                      </div>
                      <span className="social-badge">{link.status}</span>
                    </a>
                  </li>
                );
              })}
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
