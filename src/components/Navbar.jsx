import React from "react";
import "./Navbar.css";

const Navbar = () => {
  return (
    <nav className="nav">
      <div className="container nav-inner">
        <a href="#home" className="logo">Portfolio</a>

        <ul className="nav-links">
          <li><a href="#hero">Home</a></li>
          <li><a href="#about">About</a></li>
          <li><a href="#skills">Skills</a></li>
          <li><a href="#projects">Projects</a></li>
          <li><a href="#contact" className="btn-outline-small">Contact</a></li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
