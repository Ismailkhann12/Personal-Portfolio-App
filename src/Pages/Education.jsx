import React from "react";
import "./Education.css";
function Education() {
  const education = [
    {
      degree: "Bachelor of Science in Software Engineering (BSSE)",
      institute: "Institute of Management Sciences Peshawar",
      duration: "2018 – 2022",
      description:
        "Focused on software engineering, web development, databases, and modern programming technologies including React, JavaScript, and backend fundamentals.",
      image:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcScPt26Nbl3gCOdNk_pnSCXeS3hbc7UjOastn1KLBqeg9e6a3o07haWk58Q&s=10",
    },
    {
      degree: "Intermediate (FSc Pre-Engineering)",
      institute: "Quaid-e-Azam Group of Scools And Colleges Swabi",
      duration: "2016 – 2018",
      description:
        "Studied mathematics, physics, and computer science fundamentals with strong focus on problem solving and logical thinking.",
      image:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT72tz9qyY8NETkCAmkWfCEs5q348rZg11uGwbKfAPRKIqVC-kQ2DXdqTeP&s=10",
    },
    {
      degree: "Matriculation (Science)",
      institute: "Tameer-e-Seerat Public School And College Swabi",
      duration: "2014 – 2016",
      description:
        "Completed secondary education with science subjects including mathematics, physics, and computer basics.",
      image:
        "https://images.unsplash.com/photo-1523240795612-9a054b0db644?w=800",
    },
  ];

  return (
    <div className="bg-light">

      {/* HEADER */}
      <section className="py-5 bg-dark text-white text-center Edu-header mt-5 d-flex align-items-center">
        <div className="container ">
          <h1 className="fw-bold display-5">Education</h1>
          <p className="lead mt-3 text-light fs-5 fw-semibold">
            Academic background and qualifications that shaped my technical journey.
          </p>
        </div>
      </section>

      {/* CARDS */}
      <section className="py-5">
        <div className="container">
          <div className="row g-4">

            {education.map((edu, index) => (
              <div className="col-12 col-md-6 col-lg-4" key={index}>
                <div className="card border-0 shadow-lg h-100 edu-card">

                  <div className="overflow-hidden">
                    <img
                      src={edu.image}
                      alt={edu.institute}
                      className="card-img-top edu-img"
                    />
                  </div>

                  <div className="card-body p-4">
                    <h5 className="fw-bold">{edu.degree}</h5>
                    <p className="text-muted mb-1 fs-5">{edu.institute}</p>
                    <small className="text-secondary fs-6 d-block mb-3">
                      {edu.duration}
                    </small>
                    <p className="text-muted mb-0 fs-5">{edu.description}</p>
                  </div>

                </div>
              </div>
            ))}

          </div>
        </div>
      </section>

    </div>
  );
}

export default Education;