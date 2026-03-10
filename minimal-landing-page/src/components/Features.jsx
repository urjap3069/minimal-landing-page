import "../styles/features.scss";

function Features() {
  const features = [
    "Clean UI",
    "Responsive Design",
    "Fast Performance",
    "Easy Integration"
  ];

  return (
    <section className="features">
      {features.map((item, index) => (
        <div key={index} className="card">
          <h3>{item}</h3>
          <p>Short description of the feature.</p>
        </div>
      ))}
    </section>
  );
}

export default Features;
