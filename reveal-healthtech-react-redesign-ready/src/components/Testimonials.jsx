import React from "react";

export default function Testimonials() {
  const testimonials = [
    {
      name: "Aman Raj",
      role: "Co-Founder.",
      quote:
        "EzzMeD has been instrumental in accelerating our digital health platform. Their technical expertise and clinical insight are unmatched.",
      img: ""
    },
    {
      name: "Shwetaang shekhar",
      role: "Co-Founder.",
      quote:
        "The team brought our AI vision to life, integrating seamlessly with our clinical workflows while ensuring compliance and scalability.",
      img: ""
    },
    {
      name: "Om Purushottam",
      role: "Co-Founder.",
      quote:
        "Our greatest asset isn't our code; it's our people.They nurtured a culture of innovation, where every voice mattered.",
      img: ""
    },
  ];

  return (
    <section id="testimonials" className="section testimonials">
      <div className="container">
        <h2>What Our Clients Say</h2>
        <div className="testimonial-grid">
          {testimonials.map((t, i) => (
            <div className="testimonial-card" key={i}>
              <div className="testimonial-header">
                <img src={t.img} alt={t.name} className="testimonial-avatar" />
                <div>
                  <h3>{t.name}</h3>
                  <p>{t.role}</p>
                </div>
              </div>
              <p className="testimonial-quote">“{t.quote}”</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
