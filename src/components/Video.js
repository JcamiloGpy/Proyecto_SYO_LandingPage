import React from "react";
import "./Video.css";

const Video = () => {
  return (
    <section className="video-section"id="Video">
      <h2>SYO software</h2>
      <div className="video-container">
        <iframe
          width="800"
          height="500"
          src="https://www.youtube.com/embed/FUDaTKD3c5o"
          title="YouTube video player"
          frameBorder="0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        ></iframe>
      </div>
    </section>
  );
};

export default Video;
