import React from "react";
import "./Hero.css";
import bgImage from "../assets/bg.jpeg";

const Hero = () => {
  return (
   <section
  className="hero"
  id="hero"
  style={{
    backgroundImage: `linear-gradient(135deg, rgba(15, 23, 42, 0.8), rgba(30, 27, 75, 0.8)), url(${bgImage})`,
    backgroundSize: "cover",
    backgroundPosition: "center",
    backgroundRepeat: "no-repeat",
  }}
>
      <div className="hero-inner">
        {/* Left Content */}
        <div className="hero-content">
          <h1 className="hero-title">
            Hi, I’m <span className="highlight">Al Aas Bin Ashiq</span> 👋
          </h1>
          <p className="hero-subtitle">
            A passionate <span className="highlight">Web Developer , Database Developer</span> creating
            modern, responsive,  dynamic web experiences and also experience on Oracle Apex.
          </p>

          <div className="hero-buttons">
            <a href="#projects" className="btn-primary">View Projects</a>
            <a href="#contact" className="btn-outline">Contact Me</a>
          </div>
        </div>
        

        {/* Right Image */}
        <div className="hero-image">
          <img src="images/ac.jpg" alt="Profile" />
        </div>
      </div>
    </section>
  );
};

export default Hero;
