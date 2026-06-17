import React from "react";

function ExperienceCard({ title, company, duration, description, image }) {
  return (
    <div className="card border-0 shadow-lg h-100 experience-card">

      {/* IMAGE */}
      <div className="overflow-hidden">
        <img
          src={image}
          alt={company}
          className="card-img-top experience-img"
        />
      </div>

      {/* CONTENT */}
      <div className="card-body p-4">
        <h5 className="fw-bold mb-1">{title}</h5>

        <p className="text-muted mb-1 fs-5">{company}</p>

        <small className="text-secondary fs-5 d-block mb-3">
          {duration}
        </small>

        <p className="text-muted mb-0 fs-5">{description}</p>
      </div>

    </div>
  );
}

export default ExperienceCard;