<<<<<<< HEAD
import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-top">
        <div>
          <Link to="/" className="footer-brand">AHF <span>FURNITURE</span></Link>
          <p>Thoughtful furniture. Beautiful spaces.<br />Crafted with care.</p>
        </div>
        <div className="footer-nav">
          <strong>EXPLORE</strong>
          <Link to="/">Home</Link><Link to="/about">About Us</Link>
          <Link to="/projects">Our Projects</Link><Link to="/contact">Contact</Link>
        </div>
        <div className="footer-nav">
          <strong>GET IN TOUCH</strong>
          <a href="tel:+919913014019">+91 99130 14019</a>
          <a href="mailto:hira.ram.15@email.com">hira.ram.15@email.com</a>
          <a href="https://wa.me/919913014019" target="_blank" rel="noreferrer">WhatsApp ↗</a>
        </div>
      </div>
      <div className="copyright"><span>© {new Date().getFullYear()} AHF Furniture. All rights reserved.</span><span>Made with care in Gujarat, India.</span></div>
    </footer>
  );
}
=======

import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="footer">

      <div>
        <h2>AHF FURNITURE</h2>
        <p>Quality. Craftsmanship. Trust.</p>
      </div>

      <div className="footer-links">

        <Link to="/">Home</Link>
        <Link to="/about">About Us</Link>
        <Link to="/projects">Our Projects</Link>
        <Link to="/contact">Contact Us</Link>

      </div>

      <p className="copyright">
        © {new Date().getFullYear()} AHF Furniture.
        All rights reserved.
      </p>

    </footer>
  );
}

export default Footer;
>>>>>>> 3ab5d83024020cb812286478a9e4688c5161c07c
