// import React from 'react';
// import './Footer.css';
// import { FaLinkedinIn, FaInstagram, FaFacebookF, FaYoutube } from 'react-icons/fa';
// import { FaXTwitter } from 'react-icons/fa6'; 

// export default function Footer() {
//   return (
//     <footer className="footer-container">
//       <div className="footer-content-wrapper">
//         <div className="footer-top">
//           {/* Logo Section */}
//           <div className="footer-logo-section">
//              {/* Replace with <img src="logo.png" className="footer-logo-img" /> */}
//              <div className="logo-placeholder">
//                 <span className="logo-text-icon">JSB</span>
//              </div>
//           </div>

//           {/* Links Sections */}
//           <div className="footer-links">
//             <div className="link-group">
//               <h3>Explore</h3>
//               <ul>
//                 <li>Home</li>
//                 <li>About Us</li>
//                 <li>Resources</li>
//                 <li>Contact Us</li>
//               </ul>
//             </div>
//             <div className="link-group">
//               <h3>Businesses</h3>
//               <ul>
//                 <li>JSB Logistics</li>
//                 <li>DVEX</li>
//                 <li>RJ Enterprise</li>
//                 <li>JSB Farms</li>
//               </ul>
//             </div>
//             <div className="link-group">
//               <h3>Company</h3>
//               <ul>
//                 <li>Vision & Mission</li>
//                 <li>Leadership</li>
//                 <li>Achievements</li>
//                 <li>Life at JSB</li>
//               </ul>
//             </div>
//           </div>
//         </div>

//         <hr className="footer-divider" />

//         <div className="footer-bottom">
//           <p className="copyright-text">
//             © JSB Group | Logistics • Trade • Enterprise • Farms | Trusted Business Partner in India & Beyond
//           </p>
//           <div className="social-icons">
//             <a href="#"><FaLinkedinIn /></a>
//             <a href="#"><FaXTwitter /></a>
//             <a href="#"><FaInstagram /></a>
//             <a href="#"><FaFacebookF /></a>
//             <a href="#"><FaYoutube /></a>
//           </div>
//         </div>
//       </div>

//       <div className="footer-big-bg-text">
//         JSB GROUPS
//       </div>
//     </footer>
//   );
// }







import React, { useState } from 'react';
import './Footer.css';
import { FaLinkedinIn, FaInstagram, FaFacebookF, FaYoutube, FaChevronDown } from 'react-icons/fa';
import { FaXTwitter } from 'react-icons/fa6'; 

export default function Footer() {
  const [openSection, setOpenSection] = useState(null);

  const toggleSection = (section) => {
    // Sirf mobile screen size par toggle kaam karega
    if (window.innerWidth <= 768) {
      setOpenSection(openSection === section ? null : section);
    }
  };

  return (
    <footer className="footer-container">
      <div className="footer-content-wrapper">
        <div className="footer-top">
          {/* Logo Section */}
          <div className="footer-logo-section">
             <div className="logo-placeholder">
                <span className="logo-text-icon">JSB</span>
             </div>
          </div>

          {/* Links Sections with Accordion for Mobile */}
          <div className="footer-links">
            <div className={`link-group ${openSection === 'explore' ? 'active' : ''}`}>
              <h3 onClick={() => toggleSection('explore')}>
                Explore <FaChevronDown className="dropdown-icon" />
              </h3>
              <ul className="footer-list">
                <li>Home</li>
                <li>About Us</li>
                <li>Resources</li>
                <li>Contact Us</li>
              </ul>
            </div>

            <div className={`link-group ${openSection === 'businesses' ? 'active' : ''}`}>
              <h3 onClick={() => toggleSection('businesses')}>
                Businesses <FaChevronDown className="dropdown-icon" />
              </h3>
              <ul className="footer-list">
                <li>JSB Logistics</li>
                <li>DVEX</li>
                <li>RJ Enterprise</li>
                <li>JSB Farms</li>
              </ul>
            </div>

            <div className={`link-group ${openSection === 'company' ? 'active' : ''}`}>
              <h3 onClick={() => toggleSection('company')}>
                Company <FaChevronDown className="dropdown-icon" />
              </h3>
              <ul className="footer-list">
                <li>Vision & Mission</li>
                <li>Leadership</li>
                <li>Achievements</li>
                <li>Life at JSB</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p className="copyright-text">
            © JSB Group | Logistics • Trade • Enterprise • Farms | Trusted Business Partner in India & Beyond
          </p>
          <div className="social-icons">
            <a href="#"><FaLinkedinIn /></a>
            <a href="#"><FaXTwitter /></a>
            <a href="#"><FaInstagram /></a>
            <a href="#"><FaFacebookF /></a>
            <a href="#"><FaYoutube /></a>
          </div>
        </div>
      </div>

      <div className="footer-big-bg-text">
        JSB GROUPS
      </div>
    </footer>
  );
}