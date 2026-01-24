import React from 'react';
import './OurBusiness.css';
import { FiArrowUpRight } from 'react-icons/fi'; // Icon ke liye 'react-icons' install karein

const businessData = [
  {
    id: 1,
    title: "JSB Logistics",
    desc: "Trucking, Freight Forwarding and Customs Clearance",
    image: "https://safety4sea.com/wp-content/uploads/2020/06/MSC-Sveva_TTI-Long-Beach-volume-record.jpg" 
  },
  {
    id: 2,
    title: "DVEX (NVOCC – Dubai)",
    desc: "NVOCC services ensuring global trade connectivity",
    image: "https://www.arconcontainer.com/wp-content/uploads/2024/05/xpFkNnsTGmCmRyLP5nuLkYE8dC8fIlwk37jTQgLS.jpg"
  },
  {
    id: 3,
    title: "RJ Enterprise",
    desc: "Expanding into FMCG with mineral water and bakery products",
    image: "https://katrajdairy.com/wp-content/uploads/2022/06/Mango-Cup-Ice-Cream.jpg"
  },
  {
    id: 4,
    title: "JSB Farms",
    desc: "A wellness-focused service providing natural & holistic lifestyle solutions",
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQtjf3qTQqwRjNyD0QxMplwaNdWCYT8woXmkw&s"
  }
];

export default function OurBusiness() {
  return (
    <section className="our-business-section">
      {/* Background Heading Section with Pattern */}
      <div className="business-header">
        <h2 className="bg-text">OUR BUSINESS</h2>
      </div>

      {/* Services Grid Section */}
      <div className="business-grid">
        {businessData.map((item) => (
          <div key={item.id} className="business-card">
            <div 
              className="card-image" 
              style={{ backgroundImage: `url(${item.image})` }}
            ></div>
            
            <div className="card-overlay"></div>

            <div className="card-content">
              <h3 className="card-title">{item.title}</h3>
              <p className="card-description">{item.desc}</p>
              
              <div className="hover-container">
                <button className="know-more-btn">Know more</button>
                <div className="arrow-circle">
                  <FiArrowUpRight />
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}