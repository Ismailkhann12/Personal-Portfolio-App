function ExpertiseCard({ image, title, desc }) {
  return (
    <div className="col-md-4">
      <div className="card border-0 shadow-sm service-card h-100">

        <img
          src={image}
          className="card-img-top"
          alt={title}
          style={{ height: "200px", objectFit: "cover" }}
        />

        <div className="p-4 text-center">
          <h4 className="fw-bold">{title}</h4>
          <p className="text-muted fs-5">{desc}</p>
        </div>

      </div>
    </div>
  );
}

export default ExpertiseCard;