import React from 'react';
import './CTA.css';

export default function CTA() {
  return (
    <section className="cta-container">
      <div className="cta-content">
        <h2 className="cta-heading">
          Ready to Drive Growth Across <strong>Logistics</strong>, <strong>Trade</strong>, <br />
          <strong>Enterprise</strong>, and <strong>Wellness</strong> with <span className="highlight-red">JSB Groups</span>?
        </h2>
        <button className="cta-button">Get in Touch</button>
      </div>
      <div className="cta-image-wrapper">
        <img 
          src="https://jsb1.netlify.app/Images/jsbgroup.png" 
          alt="Cargo Ship" 
          className="cta-ship-image"
        />
      </div>
    </section>
  );
}