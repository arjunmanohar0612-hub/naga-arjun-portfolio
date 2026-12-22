import { FOOTER_DATA } from '../data/portfolio';
import './Footer.css';

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <div className="footer-identity">
          <span className="footer-name">{FOOTER_DATA.name}</span>
          <span className="footer-tagline">{FOOTER_DATA.tagline}</span>
        </div>

        <p className="footer-copy">{FOOTER_DATA.copyright}</p>
      </div>
    </footer>
  );
}
