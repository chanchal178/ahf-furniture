<<<<<<< HEAD
import { Link, NavLink } from "react-router-dom";
import ahfLogo from "../assets/ahf-logo.png";

export default function Navbar() {
  return (
    <nav className="navbar">
      <Link to="/" className="logo" aria-label="AHF Furniture home">
        <img src={ahfLogo} alt="AHF Furniture — Crafted for your space" className="logo-image" />
      </Link>
=======

import { Link, NavLink } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar">
      <Link to="/" className="logo">
        AHF <span>FURNITURE</span>
      </Link>

>>>>>>> 3ab5d83024020cb812286478a9e4688c5161c07c
      <div className="nav-links">
        <NavLink to="/" end>Home</NavLink>
        <NavLink to="/about">About Us</NavLink>
        <NavLink to="/projects">Our Projects</NavLink>
<<<<<<< HEAD
        <NavLink to="/contact" className="nav-contact">Contact Us <span>↗</span></NavLink>
=======
        <NavLink to="/contact">Contact Us</NavLink>
>>>>>>> 3ab5d83024020cb812286478a9e4688c5161c07c
      </div>
    </nav>
  );
}
<<<<<<< HEAD
=======

export default Navbar;
>>>>>>> 3ab5d83024020cb812286478a9e4688c5161c07c
