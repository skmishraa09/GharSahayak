import "./Services.css";

const Services = () => {
  const services = [
    {
      title: "AC Repair",
      desc: "Fast and reliable AC installation and repair services at your doorstep.",
      icon: "❄️",
    },
    {
      title: "Electrical Work",
      desc: "Certified electricians for wiring, fittings, and repairs.",
      icon: "⚡",
    },
    {
      title: "Plumbing",
      desc: "Expert plumbers for leakage fixes, pipe fitting, and maintenance.",
      icon: "🚰",
    },
    {
      title: "Home Cleaning",
      desc: "Professional deep cleaning services for your home.",
      icon: "🧹",
    },
    {
      title: "Appliance Repair",
      desc: "Repair services for washing machines, fridge, microwave & more.",
      icon: "🔧",
    },
    {
      title: "Painting Service",
      desc: "Interior & exterior painting by skilled professionals.",
      icon: "🎨",
    },
  ];

  return (
    <div className="services-page">
      <div className="services-hero">
        <h1>Our Services</h1>
        <p>Reliable & Professional Home Services by GharSahayak</p>
      </div>

      <div className="services-container">
        {services.map((service, index) => (
          <div className="service-card" key={index}>
            <div className="service-icon">{service.icon}</div>
            <h3>{service.title}</h3>
            <p>{service.desc}</p>
            <button className="service-btn">Book Now</button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Services;
