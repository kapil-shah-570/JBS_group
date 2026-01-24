// import React, { useState } from "react";
// import "./Navbar.css";

// const Navbar = () => {
//   const [isMenuOpen, setIsMenuOpen] = useState(false);

//   return (
//     <header className="navbar-wrapper">
//       <nav className="navbar-container">
//         {/* Logo */}
//         <div className="logo-section">
//           <img
//             src="https://jsb1.netlify.app/Images/logo.png"
//             alt="JSB Group"
//             className="navbar-logo"
//           />
//           <div className="vertical-divider"></div>
//         </div>

//         {/* Hamburger */}
//         <button
//           className="mobile-menu-toggle"
//           onClick={() => setIsMenuOpen(!isMenuOpen)}
//         >
//           <span className={`bar ${isMenuOpen ? "open" : ""}`}></span>
//           <span className={`bar ${isMenuOpen ? "open" : ""}`}></span>
//           <span className={`bar ${isMenuOpen ? "open" : ""}`}></span>
//         </button>

//         {/* Nav Links */}
//         <ul className={`nav-links ${isMenuOpen ? "active" : ""}`}>
//           <li>
//             <a href="/" className="nav-item active">
//               Home
//             </a>
//           </li>

//           <li className="dropdown">
//             <a href="#" className="nav-item">
//               Our Businesses <span className="dropdown-arrow">▾</span>
//             </a>
//           </li>

//           <li>
//             <a href="/about" className="nav-item">
//               About Us
//             </a>
//           </li>

//           <li>
//             <a href="/resources" className="nav-item">
//               Resources
//             </a>
//           </li>

//           <li>
//             <a href="/life-at-jsb" className="nav-item">
//               Life at JSB
//             </a>
//           </li>

//           {/* Mobile CTA */}
//           <li className="mobile-cta">
//             <button className="contact-btn">Contact Us</button>
//           </li>
//         </ul>

//         {/* Desktop CTA */}
//         <div className="desktop-cta">
//           <button className="contact-btn">Contact Us</button>
//         </div>
//       </nav>
//     </header>
//   );
// };

// export default Navbar;










import React, { useState } from "react";
import "./Navbar.css";

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="navbar-wrapper">
      <nav className="navbar-container">
        
        {/* Logo */}
        <div className="logo-section">
          <img
            src="https://jsb1.netlify.app/Images/logo.png"
            alt="JSB Group"
            className="navbar-logo"
          />
          <div className="vertical-divider"></div>
        </div>

        {/* Hamburger */}
        <button
          className="mobile-menu-toggle"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          <span className={`bar ${isMenuOpen ? "open" : ""}`}></span>
          <span className={`bar ${isMenuOpen ? "open" : ""}`}></span>
          <span className={`bar ${isMenuOpen ? "open" : ""}`}></span>
        </button>

        {/* Nav Links */}
        <ul className={`nav-links ${isMenuOpen ? "active" : ""}`}>
          <li>
            <a href="/" className="nav-item active">Home</a>
          </li>

          {/* OUR BUSINESSES DROPDOWN */}
          <li className="dropdown">
            <a href="#" className="nav-item">
              Our Businesses <span className="dropdown-arrow">▾</span>
            </a>

            <div className="mega-menu">
              <div className="mega-container">

                <div className="mega-card">
                  <img src="https://www.shutterstock.com/image-photo/travel-by-plane-woman-passenger-600nw-2467550689.jpg" />
                  <span>JSB Logistics</span>
                </div>

                <div className="mega-card">
                  <img src="https://assets.architecturaldigest.in/photos/63b8d55d6fa1694a4069c688/master/w_1600%2Cc_limit/1-Martis-Camp-Home-91-Back-2.jpg" />
                  <span>DVEX (NVOCC - Dubai)</span>
                </div>

                <div className="mega-card">
                  <img src="https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?q=80&w=800" />
                  <span>JSB Farms</span>
                </div>

                <div className="mega-card">
                  <img src="https://images.unsplash.com/photo-1600891964599-f61ba0e24092?q=80&w=800" />
                  <span>RJ Enterprise</span>
                </div>

              </div>
            </div>
          </li>

          <li>
            <a href="/about" className="nav-item">About Us</a>
          </li>

          <li>
            <a href="/resources" className="nav-item">Resources</a>
          </li>

          <li>
            <a href="/life-at-jsb" className="nav-item">Life at JSB</a>
          </li>

          {/* Mobile CTA */}
          <li className="mobile-cta">
            <button className="contact-btn">Contact Us</button>
          </li>
        </ul>

        {/* Desktop CTA */}
        <div className="desktop-cta">
          <button className="contact-btn">Contact Us</button>
        </div>

      </nav>
    </header>
  );
};

export default Navbar;
