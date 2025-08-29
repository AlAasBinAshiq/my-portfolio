import React from "react";
import "./About.css";

const About = () => {
  return (
    <section className="about" id="about">
      <div className="about-inner">
        <h1 className="about-title">About Me</h1>
        <p className="about-subtitle">
          I'm a passionate full-stack developer specializing in modern frontend technologies and
          enterprise database solutions. With expertise in Oracle Apex and healthcare systems, I create
          robust, scalable applications that make a real impact.
        </p>
        <div className="about-cards">
          <div className="about-card">
            <span className="card-icon">⬜</span>
            <h3 className="card-title">Frontend Excellence</h3>
            <p className="card-text">Creating stunning, responsive interfaces with React, Tailwind CSS, and modern web technologies</p>
          </div>
          <div className="about-card">
            <span className="card-icon">💾</span>
            <h3 className="card-title">Backend Mastery</h3>
            <p className="card-text">Expert in Oracle Apex development and database optimization for enterprise applications</p>
          </div>
          <div className="about-card">
            <span className="card-icon">🏥</span>
            <h3 className="card-title">Healthcare Solutions</h3>
            <p className="card-text">Specialized in managing HIMS and other healthcare management systems</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;