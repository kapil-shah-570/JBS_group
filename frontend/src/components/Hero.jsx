// // // import React, { useState, useEffect } from "react";
// // // import "./Hero.css";

// // // const words = ["Trade", "Logistics", "Enterprise"];

// // // const Hero = () => {
// // //   const [index, setIndex] = useState(0);

// // //   useEffect(() => {
// // //     const interval = setInterval(() => {
// // //       setIndex((prev) => (prev + 1) % words.length);
// // //     }, 2500); // 2.5 sec

// // //     return () => clearInterval(interval);
// // //   }, []);

// // //   return (
// // //     <div className="hero-container">
// // //       <div className="hero-video-wrapper">
// // //         <video
// // //           className="hero-video"
// // //           src="https://jsb1.netlify.app/Images/vid.mp4"
// // //           autoPlay
// // //           muted
// // //           loop
// // //           playsInline
// // //         ></video>

// // //         <div className="hero-overlay"></div>

// // //         <div className="hero-content">
// // //           <h1 className="hero-title">
// // //             Driving Growth Through{" "}
// // //             <span key={index} className="highlight-red animated-word">
// // //               {words[index]}
// // //             </span>
// // //           </h1>

// // //           <p className="hero-description">
// // //             JSB Group is a trusted business conglomerate offering logistics
// // //             solutions, trading expertise, enterprise services, and community
// // //             forums. With a legacy of excellence and innovation, we connect
// // //             businesses, empower growth, and deliver results.
// // //           </p>

// // //           <div className="hero-buttons">
// // //             <button className="btn-reds">Get in Touch</button>
// // //             <button className="btn-outliness">Explore Our Businesses</button>
// // //           </div>
// // //         </div>
// // //       </div>
// // //     </div>
// // //   );
// // // };

// // // export default Hero;




// // import React, { useState, useEffect } from "react";
// // import "./Hero.css";

// // const words = ["Trade", "Logistics", "Enterprise"];

// // const Hero = () => {
// //   const [index, setIndex] = useState(0);
// //   const [videoReveal, setVideoReveal] = useState(true); // 👈 NEW

// //   useEffect(() => {
// //     const interval = setInterval(() => {
// //       setIndex((prev) => (prev + 1) % words.length);
// //     }, 2500);
// //     return () => clearInterval(interval);
// //   }, []);

// //   // remove reveal after animation finishes
// //   useEffect(() => {
// //     const timer = setTimeout(() => {
// //       setVideoReveal(false);
// //     }, 1200); // must match CSS animation time
// //     return () => clearTimeout(timer);
// //   }, []);

// //   return (
// //     <div className="hero-container">
// //       <div className={`hero-video-wrapper ${videoReveal ? "video-reveal" : ""}`}>
// //         <video
// //           className="hero-video"
// //           src="https://jsb1.netlify.app/Images/vid.mp4"
// //           autoPlay
// //           muted
// //           loop
// //           playsInline
// //         ></video>

// //         <div className="hero-overlay"></div>

// //         <div className="hero-content">
// //           <h1 className="hero-title">
// //             Driving Growth Through{" "}
// //             <span key={index} className="highlight-red animated-word">
// //               {words[index]}
// //             </span>
// //           </h1>

// //           <p className="hero-description">
// //             JSB Group is a trusted business conglomerate offering logistics
// //             solutions, trading expertise, enterprise services, and community
// //             forums. With a legacy of excellence and innovation, we connect
// //             businesses, empower growth, and deliver results.
// //           </p>

// //           <div className="hero-buttons">
// //             <button className="btn-reds">Get in Touch</button>
// //             <button className="btn-outliness">Explore Our Businesses</button>
// //           </div>
// //         </div>
// //       </div>
// //     </div>
// //   );
// // };

// // export default Hero;
// import React, { useState, useEffect } from "react";
// import "./Hero.css";

// const words = ["Trade", "Logistics", "Enterprise"];

// const Hero = () => {
//   const [index, setIndex] = useState(0);
//   const [isScrolled, setIsScrolled] = useState(false);

//   useEffect(() => {
//     // Word switching logic
//     const interval = setInterval(() => {
//       setIndex((prev) => (prev + 1) % words.length);
//     }, 2500);

//     // Scroll animation logic
//     const handleScroll = () => {
//       if (window.scrollY > 50) {
//         setIsScrolled(true);
//       } else {
//         setIsScrolled(false);
//       }
//     };

//     window.addEventListener("scroll", handleScroll);
//     return () => {
//       clearInterval(interval);
//       window.removeEventListener("scroll", handleScroll);
//     };
//   }, []);

//   return (
//     <div className={`hero-container ${isScrolled ? "scrolled" : "at-top"}`}>
//       <div className="hero-video-wrapper">
//         <video
//           className="hero-video"
//           src="https://jsb1.netlify.app/Images/vid.mp4"
//           autoPlay
//           muted
//           loop
//           playsInline
//         ></video>

//         <div className="hero-overlay"></div>

//         <div className="hero-content">
//           <h1 className="hero-title">
//             Driving Growth Through{" "}
//             <span key={index} className="highlight-red animated-word">
//               {words[index]}
//             </span>
//           </h1>

//           <p className="hero-description">
//             JSB Group is a trusted business conglomerate offering logistics
//             solutions, trading expertise, enterprise services, and community
//             forums. With a legacy of excellence and innovation, we connect
//             businesses, empower growth, and deliver results.
//           </p>

//           <div className="hero-buttons">
//             <button className="btn-reds">Get in Touch</button>
//             <button className="btn-outliness">Explore Our Businesses</button>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Hero;


import React, { useState, useEffect } from "react";
import "./Hero.css";

const words = ["Trade", "Logistics", "Enterprise"];

const Hero = () => {
  const [index, setIndex] = useState(0);
  const [isLocked, setIsLocked] = useState(false); // once true, never changes

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % words.length);
    }, 2500);
    return () => clearInterval(interval);
  }, []);

  // 👇 Only first scroll will change the state
  useEffect(() => {
    const handleScroll = () => {
      if (!isLocked && window.scrollY > 5) {
        setIsLocked(true); // lock into normal mode forever
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [isLocked]);

  return (
    <div className={`hero-container ${!isLocked ? "fullscreen" : ""}`}>
      <div className="hero-video-wrapper">
        <video
          className="hero-video"
          src="https://jsb1.netlify.app/Images/vid.mp4"
          autoPlay
          muted
          loop
          playsInline
        ></video>

        <div className="hero-overlay"></div>

        <div className="hero-content">
          <h1 className="hero-title">
            Driving Growth Through{" "}
            <span key={index} className="highlight-red animated-word">
              {words[index]}
            </span>
          </h1>

          <p className="hero-description">
            JSB Group is a trusted business conglomerate offering logistics
            solutions, trading expertise, enterprise services, and community
            forums. With a legacy of excellence and innovation, we connect
            businesses, empower growth, and deliver results.
          </p>

          <div className="hero-buttons">
            <button className="btn-reds">Get in Touch</button>
            <button className="btn-outliness">Explore Our Businesses</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
