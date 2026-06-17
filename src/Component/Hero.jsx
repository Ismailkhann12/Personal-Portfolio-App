import { Link } from "react-router-dom";
function Hero() {
  return (
    <header className="py-5 mt-5 border-bottom HERO-SECTION text-white d-flex align-items-center">
      <div className="container text-center py-5">

        <span className="badge mb-3 px-3 py-2 fw-semibold"
          style={{ backgroundColor: "#6c6c6c", color: "#fff" }}>
          Available for Freelance Work
        </span>

        <h1 className="display-4 fw-bold fs-60">
          Hi, I'm <span className="text-info">Ismail Khan</span>
        </h1>

        <p className="lead text-light mt-3 fw-semibold">
          Frontend Developer | React | WordPress | UI Designer
        </p>

        <div className="mt-4 d-flex justify-content-center gap-3">
          <a href="#about" className="btn btn-light btn-lg px-4">
            Explore More
          </a>
          <Link to="/projects" className="btn btn-light btn-lg px-4">
  Projects
</Link>
        </div>
       

      </div>
    </header>
  );
}

export default Hero;