import React from 'react';
import './Testimonials.css';

const row1 = [
  { id: 1, name: "Alice Brown", role: "CTO, TechSolutions", text: "Their logistics solutions have transformed how we operate. The team's dedication and expertise.", image: "https://i.pravatar.cc/150?img=1" },
  { id: 2, name: "Sarah Johnson", role: "Manager, Global Trade Inc.", text: "JSB Logistics has been instrumental in streamlining our supply chain. Their team is highly professional.", image: "https://i.pravatar.cc/150?img=2" },
  { id: 3, name: "Michael Chen", role: "Director, OpsCorp", text: "Reliable, fast, and efficient. We couldn't ask for a better partner for our enterprise needs.", image: "https://i.pravatar.cc/150?img=3" },
];

const row2 = [
  { id: 4, name: "Emily Davis", role: "CEO, Wellness Co", text: "Exceptional service and attention to detail. They really understand the wellness industry logistics.", image: "https://i.pravatar.cc/150?img=4" },
  { id: 5, name: "Alice Brown", role: "CTO, TechSolutions", text: "Their logistics solutions have transformed how we operate. The team's dedication and expertise.", image: "https://i.pravatar.cc/150?img=5" },
  { id: 6, name: "David Wilson", role: "Ops Head, Retailify", text: "The transition was seamless. JSB Groups is a trusted partner for all our trade operations.", image: "https://i.pravatar.cc/150?img=6" },
];

export default function Testimonials() {
  // Infinite scroll ke liye data repeat kiya hai
  const scrollRow1 = [...row1, ...row1, ...row1];
  const scrollRow2 = [...row2, ...row2, ...row2];

  const RenderCard = ({ item }) => (
    <div className="testimonial-card">
      <div className="card-top">
        <span className="quote-icon">“</span>
        <img src={item.image} alt={item.name} className="user-avatar" />
      </div>
      <div className="user-meta">
        <span className="user-name">{item.name}</span>
        <span className="user-role">{item.role}</span>
      </div>
      <p className="testimonial-desc">{item.text}</p>
    </div>
  );

  return (
    <section className="testimonials-wrapper">
      <h2 className="main-title">Testimonials</h2>

      {/* Row 1: Right to Left */}
      <div className="scroll-container">
        <div className="track right-to-left">
          {scrollRow1.map((item, index) => (
            <RenderCard key={`r1-${index}`} item={item} />
          ))}
        </div>
      </div>

      {/* Row 2: Left to Right */}
      <div className="scroll-container">
        <div className="track left-to-right">
          {scrollRow2.map((item, index) => (
            <RenderCard key={`r2-${index}`} item={item} />
          ))}
        </div>
      </div>
    </section>
  );
}



