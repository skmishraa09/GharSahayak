import { useEffect, useRef, useState } from "react";
import "./ServiceSlider.css";

const services = [
  { title: "AC Repair", desc: "Fast & reliable AC repair services.", icon: "❄️" },
  { title: "Electrical Work", desc: "Certified electricians available.", icon: "⚡" },
  { title: "Plumbing", desc: "Leak fixes & pipe maintenance.", icon: "🚰" },
  { title: "Home Cleaning", desc: "Professional deep cleaning.", icon: "🧹" },
  { title: "Appliance Repair", desc: "Repair fridge & more.", icon: "🔧" },
];

const ServiceSlider = () => {
  const [index, setIndex] = useState(services.length);
  const [transition, setTransition] = useState(true);
  const sliderRef = useRef<HTMLDivElement>(null);

  // Clone first & last items for seamless loop
  const extendedServices = [
    ...services,
    ...services,
    ...services,
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => prev + 1);
    }, 2500);

    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const total = services.length;

    if (index >= total * 2) {
      setTimeout(() => {
        setTransition(false);
        setIndex(total);
      }, 600);
    }

    if (index <= 0) {
      setTimeout(() => {
        setTransition(false);
        setIndex(total);
      }, 600);
    }
  }, [index]);

  useEffect(() => {
    if (!transition) {
      requestAnimationFrame(() => {
        setTransition(true);
      });
    }
  }, [transition]);

  return (
    <div className="slider-section">
      <h2>Our Popular Services</h2>

      <div className="slider-wrapper">
        <div
          ref={sliderRef}
          className="slider-container"
          style={{
            transform: `translateX(-${index * 320}px)`,
            transition: transition ? "transform 0.6s ease-in-out" : "none",
          }}
        >
          {extendedServices.map((service, i) => (
            <div className="service-card" key={i}>
              <div className="icon">{service.icon}</div>
              <h3>{service.title}</h3>
              <p>{service.desc}</p>
              <button>Book Now</button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ServiceSlider;
