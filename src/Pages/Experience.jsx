import ExperienceCard from "../component/ExperienceCard";
import React from "react";
import "./Experience.css";

function Experience() {
  const experiences = [
    {
      title: "Frontend Developer",
      company: "Solutionica Software House – Islamabad",
      duration: "Nov 2025 – Present (Full Time)",
      description:
        "Built scalable and responsive frontend interfaces using React, HTML, CSS, JavaScript and WordPress with focus on performance and UI quality.",
      image:
        "https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=800",
    },
    {
      title: "Frontend Developer Intern",
      company: "Eziline Software House – Islamabad",
      duration: "June 2025 – Nov 2025",
      description:
        "Developed responsive UI components and landing pages using HTML, CSS, and JavaScript.",
      image:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS1RwvxP3SgCVnFM3s3GBUZ5McNmTQiV9Mh6YIL56tYeigmVUj6njDrQn5P&s=10",
    },
    {
      title: "Frontend Developer Trainee",
      company: "CodeAlpha – Remote",
      duration: "July 2025 – Aug 2025",
      description:
        "Worked in a remote team environment building frontend features and improving UI layouts.",
      image:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSy0zqt9rrsDmqs1yZGCFpdDYZJ01hzsv1rcxwarvBJ32-KvQxlXM1ZJJk&s=10",},
    {
      title: "Intern",
      company: "District Administration – Buner",
      duration: "Aug 2024 – Sep 2024",
      description:
        "Assisted in documentation, data entry, and administrative support tasks.",
      image:
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRfyc370URAFU9ywshJHmj-RMNOhboJ18S2gWpMcyTgLlxGNePTI8LbKoY&s=10",
    },
  ];

  return (
    <div className="bg-light">

      {/* HEADER */}
      <section className="py-5 mt-5 bg-dark text-white text-center Experince-div mb-5 d-flex align-items-center">
        <div className="container">
          <h1 className="fw-bold display-5">Experience</h1>
          <p className="lead mt-3 text-light fs-5 fw-semibold">
            Professional experience in frontend development, WordPress, and responsive web applications.
          </p>
        </div>
      </section>

      {/* CARDS SECTION */}
      <section className="py-5">
        <div className="container">

          <div className="row g-4">

            {experiences.map((exp, index) => (
              <div className="col-12 col-md-6" key={index}>
                <ExperienceCard {...exp} />
              </div>
            ))}

          </div>

        </div>
      </section>

    </div>
  );
}

export default Experience;