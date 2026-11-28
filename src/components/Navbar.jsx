import { Link, NavLink } from "react-router-dom";
import ahfLogo from "../assets/ahf-logo.png";

export default function Navbar() {
  return (
    <nav className="navbar">
      <Link to="/" className="logo" aria-label="AHF Furniture home">
        <img
          src={ahfLogo}
          alt="AHF Furniture — Crafted for your space"
          className="logo-image"
        />
      </Link>

      <div className="nav-links">
        <NavLink to="/" end>
          Home
        </NavLink>

        <NavLink to="/about">
          About Us
        </NavLink>

        <NavLink to="/projects">
          Our Projects
        </NavLink>

        <NavLink to="/contact" className="nav-contact">
          Contact Us <span>↗</span>
        </NavLink>
      </div>
    </nav>
  );
}