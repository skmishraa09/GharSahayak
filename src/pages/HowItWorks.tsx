import "./HowItWorks.css";

const HowItWorks = () => {
  const steps = [
    {
      title: "Choose Service",
      desc: "Select the home service you need from our wide range of professional services.",
      icon: "🛠️",
    },
    {
      title: "Book Appointment",
      desc: "Pick your preferred date & time and confirm your booking in seconds.",
      icon: "📅",
    },
    {
      title: "Verified Professional Arrives",
      desc: "Our trained and background-verified expert reaches your doorstep.",
      icon: "👨‍🔧",
    },
    {
      title: "Service Completion & Payment",
      desc: "Get the job done smoothly and pay securely after completion.",
      icon: "💳",
    },
  ];

  return (
    <div className="how-page">
      {/* Hero Section */}
      <div className="how-hero">
        <h1>How It Works</h1>
        <p>Simple, Fast & Reliable Service Process at GharSahayak</p>
      </div>

      {/* Steps Section */}
      <div className="how-container">
        {steps.map((step, index) => (
          <div className="how-card" key={index}>
            <div className="how-icon">{step.icon}</div>
            <h3>{step.title}</h3>
            <p>{step.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default HowItWorks;
