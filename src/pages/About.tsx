import "./About.css";

const About = () => {
  return (
    <div className="about-page">
      {/* Hero Section */}
      {/* <section className="about-hero">
        <div className="about-hero-content">
          <h1>
            About <span>GharSahayak</span>
          </h1>
          <p>
            Making Home Services Simple, Reliable & Affordable for Every Family
          </p>
        </div>
      </section> */}

      {/* Our Story */}
      <section className="about-section">
        <div className="about-text">
          <h2>Our Story</h2>
          <p>
            GharSahayak was founded with a simple vision — to make home services
            easy, reliable, and affordable. We connect homeowners with verified
            professionals who deliver high-quality services at your doorstep.
          </p>
          <p>
            From AC repair to plumbing and electrical work, we ensure every
            service is handled with professionalism and care.
          </p>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="why-section">
        <h2>Why Choose GharSahayak?</h2>

        <div className="why-container">
          <div className="why-card">
            <span>✔</span>
            <h3>Verified Professionals</h3>
            <p>All service experts are background-verified and trained.</p>
          </div>

          <div className="why-card">
            <span>⚡</span>
            <h3>Fast Booking</h3>
            <p>Book services within minutes with our easy system.</p>
          </div>

          <div className="why-card">
            <span>💳</span>
            <h3>Secure Payments</h3>
            <p>Safe & transparent payment options with no hidden charges.</p>
          </div>

          <div className="why-card">
            <span>⭐</span>
            <h3>Customer Satisfaction</h3>
            <p>We prioritize quality and customer happiness.</p>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="stats-section">
        <div className="stat-box">
          <h3>5000+</h3>
          <p>Happy Customers</p>
        </div>
        <div className="stat-box">
          <h3>300+</h3>
          <p>Verified Experts</p>
        </div>
        <div className="stat-box">
          <h3>15+</h3>
          <p>Services Offered</p>
        </div>
        <div className="stat-box">
          <h3>24/7</h3>
          <p>Support</p>
        </div>
      </section>

      {/* Mission Vision */}
      <section className="mission-section">
        <div className="mission-box">
          <h2>Our Mission</h2>
          <p>
            To provide reliable, fast, and affordable home services that make
            everyday life easier for families.
          </p>
        </div>

        <div className="mission-box">
          <h2>Our Vision</h2>
          <p>
            To become India's most trusted home service platform delivering
            excellence and innovation.
          </p>
        </div>
      </section>
    </div>
  );
};

export default About;
