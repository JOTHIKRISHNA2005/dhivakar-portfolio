import React from "react";

function Projects() {
  return (
    <div>
      <h2 className="mb-4">PROJECTS</h2>

      <div className="row">
        <div className="col-md-6 mb-4">
          <div className="card shadow-sm h-100">
            <div className="card-body">
              <h5 className="card-title">Yash Cloth Store</h5>
              <p className="card-text">A full-stack e-commerce platform for clothing built using MERN stack.</p>
              {/* <a href="https://github.com/fake/yash-cloth" className="btn btn-primary btn-sm" target="_blank" rel="noreferrer">
                GitHub
              </a>
              <a href="https://yashcloth.live" className="btn btn-outline-primary btn-sm ms-2" target="_blank" rel="noreferrer">
                Live Demo
              </a> */}
            </div>
          </div>
        </div>

        <div className="col-md-6 mb-4">
          <div className="card shadow-sm h-100">
            <div className="card-body">
              <h5 className="card-title">Student Stress Level Analysis</h5>
              <p className="card-text">Published a research paper analyzing stress levels among students using ML techniques.</p>
              {/* <a href="https://github.com/fake/student-stress" className="btn btn-primary btn-sm" target="_blank" rel="noreferrer">
                GitHub
              </a>
              <a href="https://stresspaper.live" className="btn btn-outline-primary btn-sm ms-2" target="_blank" rel="noreferrer">
                Paper Link
              </a> */}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Projects;
