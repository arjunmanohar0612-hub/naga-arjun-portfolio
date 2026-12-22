# Naga Arjun M — Personal Portfolio

A cinematic personal portfolio for **Naga Arjun M**, a first-year B.E. Cybersecurity student at **KPR Institute of Engineering and Technology (KPRIET)**, Coimbatore, Tamil Nadu, India.

## 🌐 Live Website

**[Visit my portfolio](https://delicate-klepon-380c54.netlify.app)**

## About Me

I am interested in cybersecurity, artificial intelligence, coding, and exploring new technologies. This portfolio presents my profile, areas of interest, certificates, and contact information.

## Features

- Dark cinematic design with neon-green accents
- Glitch typography and animated orbital graphic
- Smooth transitions and scroll-based reveals
- Responsive layout for desktop and mobile
- About Me and areas-of-interest sections
- Certificates gallery with category filters and previews
- Certificate upload interface
- Contact section

## Tech Stack

- React
- Vite
- JavaScript
- CSS
- Framer Motion

## Project Structure

```text
Naga-Arjun-Portfolio/
├── public/
│   ├── certificates/
│   │   ├── arjun certificte.pdf
│   │   ├── arjun igen.pdf
│   │   ├── AWS certificate.pdf
│   │   └── naga arjun certificate.pdf
│   └── favicon.svg
├── src/
│   ├── components/
│   ├── data/
│   ├── styles/
│   ├── App.jsx
│   └── main.jsx
├── index.html
├── package.json
├── package-lock.json
├── vite.config.js
└── README.md
```

## Run Locally

Make sure Node.js is installed, then run:

```bash
npm install
npm run dev
```

To create and preview a production build:

```bash
npm run build
npm run preview
```

## Managing Certificates

Place PDF or supported image certificate files in:

```text
public/certificates/
```

The certificate gallery discovers files in this folder when the development server or production build runs. Commit newly added certificate files to GitHub so they are included in the deployed website.

## Update Personal Links

Review `src/data/portfolio.js` and replace any placeholder email, GitHub, or LinkedIn details with the correct public links before sharing the portfolio.

---

**Learn. Build. Secure. Repeat.**
