import React from "react";
import "./DirectorMessage.css";

export default function DirectorMessage() {
  return (
    <section className="director-section">
      <h2 className="director-title">Message from our directors</h2>

      <div className="video-container">
        <video
          autoPlay
          muted
          loop
          playsInline
          className="director-video"
          poster="https://images.unsplash.com/photo-1494412574743-019582530c34?q=80&w=2070"
        >
          <source
            src="https://jsb1.netlify.app/Images/vid.mp4"
            type="video/mp4"
          />
          Your browser does not support the video tag.
        </video>
      </div>
    </section>
  );
}
