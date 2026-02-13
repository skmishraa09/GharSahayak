import "./Contact.css";

const Contact = () => {
  return (
    <div className="contact-page">

      <div className="contact-card">

        {/* Left Side - Info */}
        <div className="contact-left">
          <h2>Contact GharSahayak</h2>
          <p className="contact-sub">
            We're here to help you anytime.
          </p>

          <div className="contact-item">
            <span>📍</span>
            <p>India</p>
          </div>

          <div className="contact-item">
            <span>📞</span>
            <p>+91 98765 43210</p>
          </div>

          <div className="contact-item">
            <span>📧</span>
            <p>support@gharsahayak.com</p>
          </div>

          <div className="contact-item">
            <span>⏰</span>
            <p>24/7 Support</p>
          </div>
        </div>

        {/* Right Side - Form */}
        <div className="contact-right">
          <h2>Send Message</h2>

          <form>
            <input type="text" placeholder="Your Name" required />
            <input type="email" placeholder="Your Email" required />
            <textarea placeholder="Your Message" rows={5} required></textarea>

            <button type="submit">Send Message</button>
          </form>
        </div>

      </div>

    </div>
  );
};

export default Contact;
