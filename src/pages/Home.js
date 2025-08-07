// src/pages/Home.jsx
import React, { useRef } from "react";
import "./Home.css";
import About from "./About";
import Projects from "./Projects";
import Contact from "./Contact";
import Skills from "./Skills";
import profileImg from "../assets/dhivakar.png"; 

function Home() {
  const aboutRef = useRef(null);
  const projectsRef = useRef(null);
  const contactRef = useRef(null);

  const scrollToSection = (ref) => {
    ref.current?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <>
      <nav className="navbar fixed-top navbar-expand-lg navbar-dark bg-dark px-4">
        <div className="navbar-nav ms-auto">
          <button className="nav-link btn btn-link text-white" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>Home</button>
          <button className="nav-link btn btn-link text-white" onClick={() => scrollToSection(aboutRef)}>About</button>  
          <button className="nav-link btn btn-link text-white" onClick={() => scrollToSection(projectsRef)}>Projects</button>
          <button className="nav-link btn btn-link text-white" onClick={() => scrollToSection(contactRef)}>Contact</button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="home-section d-flex align-items-center justify-content-center">
        <div className="glass-card text-center p-4">
          <div className="profile-wrapper mb-4">
          <img src={profileImg} alt="Profile" className="profile-img" />
        </div>
          <h1>Hello, I'm <span className="highlight">Dhivakar</span></h1>
          <p className="lead">Full Stack Developer & Software Tester</p>
          <div className="resume-buttons d-flex justify-content-center gap-3 mt-4 flex-wrap">
            <a href="/Dhivakar_Resume.pdf" className="btn resume-btn" download>📥 Download Resume</a>
            <a href="/Dhivakar_Resume.pdf" className="btn resume-btn-outline" target="_blank">👁️ View Online</a>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section ref={aboutRef} className="section-padding bg-light">
        <About />
      </section>

      {/* Projects Section */}
      <section ref={projectsRef} className="section-padding bg-white">
        <Projects />
      </section>

      <section id="skills">
        <Skills />
      </section>

      {/* Contact Section */}
      <section ref={contactRef} className="section-padding bg-light">
        <Contact />
      </section>
    </>
  );
}

export default Home;
