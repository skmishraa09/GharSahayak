import { useState } from "react";
import { useNavigate } from "react-router-dom";
import logo from "../assets/logo.png";
import "./Navbar.css";

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();

  const handleNavigation = (path: string) => {
    navigate(path);
    setIsOpen(false);
  };

  return (
    <>
      <nav className="navbar">
        <div className="navbar-container">
          {/* Logo */}
          <div className="logo-container" onClick={() => handleNavigation("/")}>
            <img src={logo} alt="Logo" className="logo-img" />
            <h2 className="logo-text">GharSahayak</h2>
          </div>

          {/* Desktop Links */}
          <div className="nav-links-desktop">
            <a onClick={() => handleNavigation("/")}>Home</a>
            <a onClick={() => handleNavigation("/Services")}>Services</a>
            <a onClick={() => handleNavigation("/Pricing")}>Pricing</a>
            <a onClick={() => handleNavigation("/HowItWorks")}>How It Works</a>
            <a onClick={() => handleNavigation("/About")}>About</a>
            <a onClick={() => handleNavigation("/Contact")}>Contact</a>

            <button
              className="login-btn"
              onClick={() => handleNavigation("/login")}
            >
              Login
            </button>

            <button
              className="book-btn"
              onClick={() => handleNavigation("/BookNow")}
            >
              Book Now
            </button>
          </div>

          {/* Hamburger */}
          <div className="menu-icon" onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? "✖" : "☰"}
          </div>
        </div>
      </nav>

      {/* Overlay */}
      {isOpen && (
        <div className="overlay" onClick={() => setIsOpen(false)}></div>
      )}

      {/* Mobile Sidebar */}
      <div className={`mobile-sidebar ${isOpen ? "active" : ""}`}>
        <a onClick={() => handleNavigation("/")}>Home</a>
        <a onClick={() => handleNavigation("/Services")}>Services</a>
        <a onClick={() => handleNavigation("/Pricing")}>Pricing</a>
        <a onClick={() => handleNavigation("/HowItWorks")}>How It Works</a>
        <a onClick={() => handleNavigation("/About")}>About</a>
        <a onClick={() => handleNavigation("/Contact")}>Contact</a>

        <button
          className="login-btn"
          onClick={() => handleNavigation("/login")}
        >
          Login
        </button>

        <button
          className="book-btn"
          onClick={() => handleNavigation("/BookNow")}
        >
          Book Now
        </button>
      </div>
    </>
  );
};

export default Navbar;
