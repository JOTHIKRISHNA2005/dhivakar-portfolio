// src/components/Navbar.jsx
import React, { useState } from "react";
import "./Navbar.css";
import { Link as ScrollLink } from "react-scroll";
import { FaEllipsisV } from "react-icons/fa"; // Three-dot icon

const Navbar = () => {
  const [isMobileMenuOpen, setMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => {
    setMobileMenuOpen(!isMobileMenuOpen);
  };

  return (
    <nav className="navbar">
      <div className="navbar-brand">Dhivakar</div>

      {/* Three-dot menu icon (mobile only) */}
      <button className="menu-toggle" onClick={toggleMobileMenu}>
        <FaEllipsisV />
      </button>

      <ul className={`nav-links ${isMobileMenuOpen ? "open" : ""}`}>
        <li><ScrollLink to="home" smooth={true} duration={500}>Home</ScrollLink></li>
        <li><ScrollLink to="about" smooth={true} duration={500}>About</ScrollLink></li>
        <li><ScrollLink to="projects" smooth={true} duration={500}>Projects</ScrollLink></li>
        <li><ScrollLink to="contact" smooth={true} duration={500}>Contact</ScrollLink></li>
      </ul>
    </nav>
  );
};

export default Navbar;
