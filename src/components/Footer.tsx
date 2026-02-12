import "./Footer.css";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">

        {/* Company Info */}
        <div className="footer-section">
          <h2 className="footer-logo">GharSahayak</h2>
          <p>
            Your trusted partner for home services. 
            From electricians to AC repair, we provide 
            reliable professionals at your doorstep.
          </p>
        </div>

        {/* Quick Links */}
        <div className="footer-section">
          <h3>Quick Links</h3>
          <ul>
            <li>Home</li>
            <li>Services</li>
            <li>Pricing</li>
            <li>About Us</li>
            <li>Contact</li>
          </ul>
        </div>

        {/* Services */}
        <div className="footer-section">
          <h3>Our Services</h3>
          <ul>
            <li>AC Repair</li>
            <li>Electrical Work</li>
            <li>Plumbing</li>
            <li>Home Cleaning</li>
            <li>Appliance Repair</li>
          </ul>
        </div>

        {/* Contact */}
        <div className="footer-section">
          <h3>Contact Us</h3>
          <p>Email: support@gharsahayak.com</p>
          <p>Phone: +91 9142624636</p>
          <p>Location: India</p>

          <div className="social-icons">
            <span>🌐</span>
            <span>📘</span>
            <span>📷</span>
            <span>🐦</span>
          </div>
        </div>

      </div>

      <div className="footer-bottom">
        © {new Date().getFullYear()} GharSahayak. All Rights Reserved.
      </div>
    </footer>
  );
};

export default Footer;
