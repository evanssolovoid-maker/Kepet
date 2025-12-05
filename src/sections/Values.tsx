export default function Values() {
  const values = [
    {
      title: "Innovation",
      description:
        "We embrace creativity and cutting-edge technology to deliver lasting engineering solutions.",
      icon: "/illustrations/Environment-bro.svg",
    },
    {
      title: "Integrity",
      description:
        "Our actions are guided by honesty, transparency, and a strong sense of responsibility.",
      icon: "/illustrations/integrity.svg",
    },
    {
      title: "Sustainability",
      description:
        "We are committed to protecting the environment and promoting long-term community development.",
      icon: "/illustrations/sustainability.svg",
    },
  ];

  return (
    <section className="values-section container">
      <h2>Our Values</h2>
      <div className="values-grid">
        {values.map((val, i) => (
          <div key={i} className="value-card">
            <img src={val.icon} alt={val.title} className="value-icon" />
            <h3>{val.title}</h3>
            <p>{val.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
