import { useState } from "react";
import { NavLink } from "react-router-dom";
import "./Navbar.css";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="navbar-custom">

      {/* LOGO */}
      <h2 className="logo">
  Ismail <span class="text-info">Khan</span>
</h2>


      {/* HAMBURGER ICON (MOBILE) */}
      <div className="menu-icon" onClick={() => setMenuOpen(!menuOpen)}>
        ☰
      </div>

      {/* MENU */}
      <ul className={`nav-links ${menuOpen ? "active" : ""}`}>

        <li>
          <NavLink to="/" onClick={() => setMenuOpen(false)}>Home</NavLink>
        </li>

        <li>
          <NavLink to="/education" onClick={() => setMenuOpen(false)}>Education</NavLink>
        </li>

        <li>
          <NavLink to="/experience" onClick={() => setMenuOpen(false)}>Experience</NavLink>
        </li>

        <li>
          <NavLink to="/skills" onClick={() => setMenuOpen(false)}>Skills</NavLink>
        </li>
        <li>
          <NavLink to="/projects" onClick={() => setMenuOpen(false)}>Projects</NavLink>
        </li>
     

      </ul>

    </nav>
  );
}

export default Navbar;