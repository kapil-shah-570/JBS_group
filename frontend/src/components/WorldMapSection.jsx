import React from 'react';
import './WorldMapSection.css';

export default function WorldMapSection() {
  return (
    <section className="world-section">
      <div className="text-content">
        <p className="sub-heading">JSB Group — A Legacy of Trust and Innovation</p>
        <h2 className="main-heading">
          Powering logistics, enterprise, and <br />
          wellness across borders.
        </h2>
      </div>
      
      <div className="map-container">
        {/* Aapka provide kiya hua exact image link */}
        <img 
          src="https://jsb1.netlify.app/Images/map.png" 
          alt="JSB World Map" 
          className="dotted-map"
        />
      </div>
    </section>
  );
}