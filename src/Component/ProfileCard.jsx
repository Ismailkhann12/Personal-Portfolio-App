function ProfileCard({ image, title, desc, link }) {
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

          <a href={link} className="btn btn-info btn-lg mt-2">
            View Details
          </a>
        </div>

      </div>
    </div>
  );
}

export default ProfileCard;