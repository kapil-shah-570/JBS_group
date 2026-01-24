import React from 'react';
import './StatsSection.css';

const statsData = [
  {
    value: "15+",
    title: "Countries Served",
    desc: "Logistics, shipping, and trade coverage across Asia, Africa & Middle East."
  },
  {
    value: "8k+ p.a.",
    title: "Shipments Managed",
    desc: "Efficient export-import operations powered by JSB Logistics."
  },
  {
    value: "4",
    title: "Business Verticals",
    desc: "Logistics, NVOCC, FMCG, and Wellness."
  },
  {
    value: "100+",
    title: "Partners & Clients",
    desc: "Trusted by exporters, importers, and trade leaders worldwide."
  }
];

export default function StatsSection() {
  return (
    <section className="stats-wrapper">
      <div className="stats-grid">
        {statsData.map((stat, index) => (
          <div key={index} className="stat-item">
            <h2 className="stat-value">{stat.value}</h2>
            <hr className="stat-line" />
            <h3 className="stat-title">{stat.title}</h3>
            <p className="stat-desc">{stat.desc}</p>
          </div>
        ))}
      </div>

      <div className="stats-buttons">
        <button className="btn-red">Get in Touch</button>
        <button className="btn-outline">Know more about us</button>
      </div>
    </section>
  );
}