import React from "react";
import "./Skills.css";

const Skills = () => {
  return (
    <section className="skills" id="skills">
      <div className="skills-inner">
        <h1 className="skills-title">Technical Skills</h1>
        <p className="skills-subtitle">Proficiency levels in technologies I work with daily</p>
        <div className="skills-list">
          <div className="skill-item">
            <span className="skill-name">HTML5</span>
            <div className="skill-bar">
              <div className="skill-progress" style={{ width: "95%" }}></div>
            </div>
            <span className="skill-percentage">95%</span>
          </div>
          <div className="skill-item">
            <span className="skill-name">CSS</span>
            <div className="skill-bar">
              <div className="skill-progress" style={{ width: "90%" }}></div>
            </div>
            <span className="skill-percentage">90%</span>
          </div>
          <div className="skill-item">
            <span className="skill-name">Bootstrap</span>
            <div className="skill-bar">
              <div className="skill-progress" style={{ width: "85%" }}></div>
            </div>
            <span className="skill-percentage">80%</span>
          </div>
          <div className="skill-item">
            <span className="skill-name">React</span>
            <div className="skill-bar">
              <div className="skill-progress" style={{ width: "88%" }}></div>
            </div>
            <span className="skill-percentage">60%</span>
          </div>
          <div className="skill-item">
            <span className="skill-name">Tailwind CSS</span>
            <div className="skill-bar">
              <div className="skill-progress" style={{ width: "92%" }}></div>
            </div>
            <span className="skill-percentage">70%</span>
          </div>
          <div className="skill-item">
            <span className="skill-name">Oracle Apex</span>
            <div className="skill-bar">
              <div className="skill-progress" style={{ width: "85%" }}></div>
            </div>
            <span className="skill-percentage">85%</span>
          </div>
          <div className="skill-item">
            <span className="skill-name">JavaScript</span>
            <div className="skill-bar">
              <div className="skill-progress" style={{ width: "87%" }}></div>
            </div>
            <span className="skill-percentage">65%</span>
          </div>
          <div className="skill-item">
            <span className="skill-name">PL/SQL</span>
            <div className="skill-bar">
              <div className="skill-progress" style={{ width: "80%" }}></div>
            </div>
            <span className="skill-percentage">75%</span>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;