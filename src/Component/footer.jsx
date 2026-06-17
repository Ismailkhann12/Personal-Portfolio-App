import { NavLink } from "react-router-dom";
import "./Footer.css";
import { FaGithub, FaLinkedin, FaFacebook, FaEnvelope,
  FaPhoneAlt,
  FaMapMarkerAlt } from "react-icons/fa";

function Footer() {
  return (
    <footer className="footer py-5 mt-5">
      <div className="container">

        <div className="row">

          {/* About */}
          <div className="col-md-4 mb-4">
            <h3 className="fw-bold fs-2">
              Ismail <span className="text-info">Khan</span>
            </h3>

            <p className="mt-3 text-light fs-5">
              Software Engineer & Frontend Developer specializing in React,
              WordPress, and modern web applications.
            </p>
          </div>

          {/* Quick Links */}
          <div className="col-md-4 mb-4">
            <h5 className="fw-bold mb-3">Quick Links</h5>

            <ul className="list-unstyled">
              <li>
                <NavLink to="/" className="footer-link">
                  Home
                </NavLink>
              </li>

              <li>
                <NavLink to="/education" className="footer-link">
                  Education
                </NavLink>
              </li>

              <li>
                <NavLink to="/experience" className="footer-link">
                  Experience
                </NavLink>
              </li>

              <li>
                <NavLink to="/skills" className="footer-link">
                  Skills
                </NavLink>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div className="col-md-4 mb-4">
            <h5 className="fw-bold mb-3 ">Get In Touch</h5>

            <p className="text-light fs-5 d-flex align-items-center gap-2 cursor-pointer">
    <FaEnvelope className="text-info " />
    ismailkhann027@gmail.com
  </p>

  <p className="text-light fs-5 d-flex align-items-center gap-2 cursor-pointer">
    <FaPhoneAlt className="text-info " />
    +92 336 0829658
  </p>

  <p className="text-light fs-5 d-flex align-items-center gap-2 cursor-pointer ">
    <FaMapMarkerAlt className="text-info " />
    Rawalpindi, Pakistan
  </p>

<div className="social-icons mt-3">

  <a
    href="https://github.com/Ismailkhann12"
    target="_blank"
    rel="noopener noreferrer"
  >
    <FaGithub size={25} />
  </a>

  <a
    href="https://www.linkedin.com/in/ismail-khan-865297224/"
    target="_blank"
    rel="noopener noreferrer"
  >
    <FaLinkedin size={25} />
  </a>

  <a
    href="#"
    target="_blank"
    rel="noopener noreferrer"
  >
    <FaFacebook size={25} />
  </a>

</div>

          </div>

        </div>

        <hr />

        <div className="text-center text-light fs-5">
          © 2026 Ismail Khan. All Rights Reserved.
        </div>

      </div>
    </footer>
  );
}

export default Footer;