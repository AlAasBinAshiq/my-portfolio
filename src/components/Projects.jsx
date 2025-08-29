import React from "react";
import "./Project.css";

const Projects = () => {
  return (
    <section className="projects" id="projects">
      <div className="projects-inner">
        <h1 className="projects-title">Featured Projects</h1>
        <p className="projects-subtitle">A showcase of my recent work and achievements</p>
        <div className="projects-grid">
          <div className="project-card">
            <div className="project-image">
              <img src="/images/project-hims.png" alt="HIMS" />
              <div className="overlay">
                <a href="#" className="btn-demo">Live Demo</a>
                <a href="#" className="btn-code">
                  <img src="https://github.githubassets.com/favicons/favicon.png" alt="GitHub" className="github-logo" />
                  Code
                </a>
              </div>
            </div>
            <div className="project-content">
              <h3 className="project-name">HIMS - Healthcare Management System</h3>
              <p className="project-description">A comprehensive Healthcare Information Management System built with Oracle Apex. Features patient records, appointment scheduling, billing, and reporting modules.</p>
              <div className="project-tags">
                <span className="tag">Oracle Apex</span>
                <span className="tag">PL/SQL</span>
                <span className="tag">JavaScript</span>
                <span className="tag">CSS</span>
              </div>
            </div>
          </div>
          <div className="project-card">
            <div className="project-image">
              <img src="/images/task1.png" alt="Edusity App" />
              <div className="overlay">
                <a href="#" className="btn-demo">Live Demo</a>
                <a href="#" className="btn-code">
                  <img src="https://github.githubassets.com/favicons/favicon.png" alt="GitHub" className="github-logo" />
                  Code
                </a>
              </div>
            </div>
            <div className="project-content">
              <h3 className="project-name">Edusity App</h3>
              <p className="project-description">A dynamic educational platform designed to enhance learning with interactive courses and resources.</p>
              <div className="project-tags">
                <span className="tag">React</span>
                <span className="tag">Tailwind CSS</span>
                <span className="tag">JavaScript</span>
                <span className="tag">HTML</span>
              </div>
            </div>
          </div>
          <div className="project-card">
            <div className="project-image">
              <img src="/images/task2.png" alt="Real Estate App" />
              <div className="overlay">
                <a href="#" className="btn-demo">Live Demo</a>
                <a href="#" className="btn-code">
                  <img src="https://github.githubassets.com/favicons/favicon.png" alt="GitHub" className="github-logo" />
                  Code
                </a>
              </div>
            </div>
            <div className="project-content">
              <h3 className="project-name">Real Estate App</h3>
              <p className="project-description">A modern real estate app designed to help users discover, explore, and manage properties with ease.</p>
              <div className="project-tags">
                <span className="tag">React</span>
                <span className="tag">Tailwind CSS</span>
                <span className="tag">CSS</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Projects;