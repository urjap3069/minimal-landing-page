import React from 'react';

const features = [
  {
    title: 'Fast Performance',
    desc: 'Lightning quick load times with optimized code.',
    icon: '⚡'
  },
  {
    title: 'Fully Responsive',
    desc: 'Perfect on every device, from mobile to desktop.',
    icon: '📱'
  },
  {
    title: 'Easy to Customize',
    desc: 'Modular components for rapid deployment.',
    icon: '🔧'
  },
  {
    title: 'SEO Optimized',
    desc: 'Built with modern best practices for search.',
    icon: '🔍'
  }
];

const Features = () => {
  return (
    <section className="features">
      <div className="features__container">
        <h2 className="features__title fade-in">Key Features</h2>
        <div className="features__grid">
          {features.map((feature, index) => (
            <div key={feature.title} className={`feature-card slide-up-delay-${index}`}>
              <span className="feature-card__icon">{feature.icon}</span>
              <h3 className="feature-card__title">{feature.title}</h3>
              <p className="feature-card__desc">{feature.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Features;
