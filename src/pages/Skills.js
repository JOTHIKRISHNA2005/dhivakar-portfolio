// src/components/Skills.js
import React from 'react';
import './Skills.css';

const skills = [
  { name: 'HTML5', icon: 'fab fa-html5', color: '#e34c26' },
  { name: 'CSS3', icon: 'fab fa-css3-alt', color: '#264de4' },
  { name: 'JavaScript', icon: 'fab fa-js', color: '#f0db4f' },
  { name: 'React', icon: 'fab fa-react', color: '#61dbfb' },
  { name: 'Node.js', icon: 'fab fa-node', color: '#68a063' },
  { name: 'Git', icon: 'fab fa-git-alt', color: '#f1502f' },
{ name: "Unity Game Engine", icon: "bi bi-controller" },
  { name: 'Selenium', icon: 'fas fa-vial', color: '#43b02a' }, 
  { name: 'C Programming', icon: 'fas fa-code', color: '#555' },
  { name: 'Java', icon: 'fab fa-java', color: '#f89820' },
  { name: 'Python', icon: 'fab fa-python', color: '#3776AB' },
];

const Skills = () => {
  return (
    <section id="skills" className="skills-section">
      <div className="container">
        <h2 className="text-center mb-4">My Skills</h2>
        <div className="row justify-content-center">
          {skills.map((skill, index) => (
            <div key={index} className="col-6 col-sm-4 col-md-3 mb-4">
              <div className="skill-card text-center">
                <i className={`${skill.icon} skill-icon`} style={{ color: skill.color }}></i>
                <p className="mt-2">{skill.name}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
