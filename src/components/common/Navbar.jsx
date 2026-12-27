
import React, { useEffect, useState } from "react";
import "./Navbar.css";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { auth } from "../../config/firebase";
import { signOut } from "firebase/auth";

function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleLogout = async () => {
    try {
      await signOut(auth);
      setMenuOpen(false);
      navigate("/login");
    } catch (error) {
      console.log(error.message);
    }
  };

  const links = [
    { name: "Home", path: "/home" },
    { name: "Blogs", path: "/blogs" },
    { name: "Admin", path: "/admin" },
  ];

  return (
    <nav className={`premium-navbar ${scrolled ? "navbar-scrolled" : ""}`}>
      <div className="nav-glow"></div>

      <div className="premium-nav-inner">
        <Link to="/home" className="premium-logo">
          <span className="logo-box">K</span>
          <span className="logo-name">
            KARTHIKA<span>.</span>
            <small>DEVELOPER PORTFOLIO</small>
          </span>
        </Link>

        <button
          className="premium-menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
        >
          {menuOpen ? "✕" : "☰"}
        </button>

        <div className={`premium-nav-links ${menuOpen ? "nav-open" : ""}`}>
          {links.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              onClick={() => setMenuOpen(false)}
              className={location.pathname === link.path ? "active-link" : ""}
            >
              {link.name}
              {location.pathname === link.path && (
                <span className="active-indicator"></span>
              )}
            </Link>
          ))}

          {auth.currentUser ? (
            <button className="premium-login-btn" onClick={handleLogout}>
              Logout <span>↗</span>
            </button>
          ) : (
            <button
              className="premium-login-btn"
              onClick={() => {
                setMenuOpen(false);
                navigate("/login");
              }}
            >
              Let's Connect <span>↗</span>
            </button>
          )}
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
