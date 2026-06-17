function ProfessionalCard({ image, title, desc }) {
  return (
    <div className="col-md-4">
      <div className="card skill-card text-center overflow-hidden h-100">

        <img
          src={image}
          className="card-img-top"
          alt={title}
          style={{ height: "220px", objectFit: "cover" }}
        />

        <div className="p-4">
          <h4 className="fw-bold fs-5">{title}</h4>

          <p className="text-muted fs-5">
            {desc}
          </p>
        </div>

      </div>
    </div>
  );
}

export default ProfessionalCard;