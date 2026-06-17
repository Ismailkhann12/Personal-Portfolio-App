import React from "react";
import "./Projects.css";
import projects from "../component/projectsData";

function Projects() {
return (
<> <section className="projects-header py-5 text-center d-flex align-items-center"> <div className="container"> <h1 className="display-5 fw-bold text-white">Projects</h1>


      <p className="lead mt-3 text-light fs-5 fw-semibold">
        Explore some of my featured projects that demonstrate my expertise in Front-end Development, React, and WordPress. Each project reflects my focus on responsive design, clean code, and creating exceptional user experiences.
      </p>
    </div>
  </section>

  <section className="py-5">
    <div className="container">
      <div className="row g-4">
        {projects.map((project) => (
          <div className="col-lg-4 col-md-6" key={project.id}>
            <div className="project-card h-100">

              <img
                src={project.image}
                alt={project.title}
                className="img-fluid project-img"
              />

              <div className="p-4">
                <h4 className="fw-bold">{project.title}</h4>

                <p className="text-secondary">
                  {project.desc}
                </p>

                <p>
                  <strong>Technologies:</strong>
                  <br />
                  {project.tech}
                </p>

                <div className="d-flex gap-3 mt-3">
                  <a href={project.github} className="btn btn-outline-light">
                    GitHub
                  </a>

                  <a href={project.live} className="btn btn-info">
                    Live Demo
                  </a>
                </div>

              </div>

            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
</>

);
}

export default Projects;
