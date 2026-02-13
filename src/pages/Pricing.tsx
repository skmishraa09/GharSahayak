import "./Pricing.css";

const Pricing = () => {
  const plans = [
    {
      name: "Basic",
      price: "₹299",
      desc: "Perfect for small home repairs",
      features: [
        "1 Service Visit",
        "Standard Support",
        "Verified Professional",
        "Basic Inspection",
      ],
      highlight: false,
    },
    {
      name: "Standard",
      price: "₹799",
      desc: "Most Popular Plan",
      features: [
        "3 Service Visits",
        "Priority Support",
        "Verified Professional",
        "Detailed Inspection",
        "Service Warranty",
      ],
      highlight: true,
    },
    {
      name: "Premium",
      price: "₹1499",
      desc: "Complete Home Care Package",
      features: [
        "Unlimited Service Visits",
        "24/7 Priority Support",
        "Expert Professionals",
        "Full Home Inspection",
        "Extended Warranty",
      ],
      highlight: false,
    },
  ];

  return (
    <div className="pricing-page">
      <div className="pricing-hero">
        <h1>Our Pricing Plans</h1>
        <p>Affordable & Transparent Pricing for Every Home</p>
      </div>

      <div className="pricing-container">
        {plans.map((plan, index) => (
          <div
            key={index}
            className={`pricing-card ${plan.highlight ? "popular" : ""}`}
          >
            {plan.highlight && <div className="badge">Most Popular</div>}

            <h2>{plan.name}</h2>
            <p className="price">{plan.price}</p>
            <p className="plan-desc">{plan.desc}</p>

            <ul>
              {plan.features.map((feature, i) => (
                <li key={i}>✔ {feature}</li>
              ))}
            </ul>

            <button className="pricing-btn">Choose Plan</button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Pricing;
