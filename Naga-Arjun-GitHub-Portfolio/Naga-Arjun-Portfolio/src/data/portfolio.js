export const PERSONAL_INFO = {
  brand: 'NAGA ARJUN M',
  shortTag: 'CYBERSECURITY STUDENT / COIMBATORE, INDIA',
  firstName: 'NAGA ARJUN',
  subheading: 'M — Building curiosity into capability.',
  description:
    'Exploring the intersection of cybersecurity, artificial intelligence and code. Always learning. Always building.',
  college: 'KPR Institute of Engineering and Technology (KPRIET)',
  collegeShort: 'KPRIET',
  degree: 'B.E. Cybersecurity',
  year: 'First Year',
  location: 'Coimbatore, Tamil Nadu, India',
};

export const NAV_LINKS = [
  { id: 'hero', label: '00. Index' },
  { id: 'about', label: '01. About' },
  { id: 'interests', label: '02. Interests' },
  { id: 'certificates', label: '03. Certifications' },
  { id: 'contact', label: '04. Contact' },
];

export const ABOUT_DATA = {
  tag: '01 // PROFILE',
  heading: 'CURIOUS MIND. SECURITY-FIRST MINDSET.',
  lead: 'I am Naga Arjun M, a first-year B.E. Cybersecurity student at KPR Institute of Engineering and Technology (KPRIET), Coimbatore.',
  body: 'Driven by how systems work beneath the surface—and how they can be protected, automated, and elevated through intelligent software. Every vulnerability understood and every line of code written is a step from curiosity toward real capability.',
  blocks: [
    {
      code: 'SYS.EDU',
      label: 'Education',
      value: 'B.E. Cybersecurity — First Year',
    },
    {
      code: 'SYS.INST',
      label: 'Institution',
      value: 'KPRIET',
      detail: 'KPR Institute of Engineering and Technology',
    },
    {
      code: 'SYS.LOC',
      label: 'Location',
      value: 'Coimbatore, Tamil Nadu',
      detail: 'India',
    },
  ],
};

export const INTERESTS_DATA = {
  tag: '02 // FOCUS DOMAINS',
  heading: 'CORE INTERESTS & EXPLORATION.',
  cards: [
    {
      id: 'cybersecurity',
      index: 'CARD 01',
      title: 'CYBERSECURITY',
      description:
        'Learning digital security, vulnerabilities, ethical hacking concepts and secure systems.',
      tags: ['Ethical Hacking', 'Network Defense', 'System Security'],
      icon: 'shield',
    },
    {
      id: 'ai',
      index: 'CARD 02',
      title: 'ARTIFICIAL INTELLIGENCE',
      description:
        'Exploring AI concepts, generative AI and intelligent applications.',
      tags: ['Generative AI', 'Intelligent Systems', 'Automation'],
      icon: 'neural',
    },
    {
      id: 'coding',
      index: 'CARD 03',
      title: 'CODING & LEARNING',
      description:
        'Developing programming skills, experimenting with technology and building new things.',
      tags: ['Software Craft', 'Experimentation', 'Continuous Growth'],
      icon: 'terminal',
    },
  ],
};

export const CERTIFICATE_CATEGORIES = [
  'All',
  'Cybersecurity',
  'Artificial Intelligence',
  'Programming',
  'Workshops & Hackathons',
  'Other Achievements',
];

export const CERTIFICATES_DATA = {
  tag: '03 // CERTIFICATIONS & ACHIEVEMENTS',
  heading: 'PROOF OF LEARNING.',
  subheading: 'Knowledge gained. Skills developed. Progress documented.',
  subtitle: 'Every milestone is another step forward.',
};

/**
 * Certificate files placed in /public/certificates/ (.jpg, .png, .webp, .pdf)
 * are automatically discovered at build/dev time and rendered in the gallery.
 *
 * Optionally add matching entries here to customize title, issuer, date,
 * category, previewImage, description, or verificationUrl without duplicating
 * auto-discovered files.
 *
 * Example entry:
 * {
 *   id: 'cert-01',
 *   title: 'Course or Achievement Title',
 *   issuer: 'Issuing Organization',
 *   date: 'December 2026',
 *   category: 'Cybersecurity', // One of CERTIFICATE_CATEGORIES (excluding 'All')
 *   description: 'Short summary of skills learned or milestone achieved.',
 *   fileUrl: '/certificates/example.pdf',
 *   previewImage: '/certificates/example-preview.png', // Optional thumbnail for PDFs
 *   fileType: 'pdf', // 'image' | 'pdf'
 *   verificationUrl: 'https://verify.example.com/credential-id',
 * }
 */
export const INITIAL_CERTIFICATES = [];

export const CONTACT_DATA = {
  tag: '04 // TRANSMISSION',
  heading: 'STAY CURIOUS. STAY CONNECTED.',
  text: 'Always open to learning, collaborating and exploring new ideas.',
  email: 'nagaarjun.m@example.com',
  links: [
    {
      id: 'github',
      label: 'GitHub',
      handle: 'github.com/nagaarjun-m',
      href: 'https://github.com/nagaarjun-m',
      status: 'Placeholder Link',
    },
    {
      id: 'linkedin',
      label: 'LinkedIn',
      handle: 'linkedin.com/in/nagaarjun-m',
      href: 'https://linkedin.com/in/nagaarjun-m',
      status: 'Placeholder Link',
    },
  ],
};

export const FOOTER_DATA = {
  name: 'NAGA ARJUN M',
  tagline: 'DESIGNED TO LEARN. BUILT TO EXPLORE.',
  copyright: '© 2026 NAGA ARJUN M',
};
