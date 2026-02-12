import "./HeroSection.css";

const HeroSection = () => {
  return (
    <section className="hero-section">
      <video
        className="hero-video"
        src="/video.mp4"   
        autoPlay
        loop
        muted
        playsInline
      />

      <div className="hero-overlay"></div>

      <div className="hero-content">
        <h1>Welcome to GharSahayak</h1>
        <p>Trusted Home Services at Your Doorstep</p>
        <button className="hero-btn">Book Now</button>
      </div>
    </section>
  );
};

export default HeroSection;
