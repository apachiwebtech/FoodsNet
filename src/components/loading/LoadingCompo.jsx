import React from "react";
import "./LoadingCompo.css";
import loadingVideo from "../../assets/logoload.mp4"; // path to your video

const LoadingCompo = ({ fullPage }) => {
  return (
    <div className={fullPage ? "loading-overlay" : "loading-inline"}>
      <video
        src={loadingVideo}
        autoPlay
        loop
        muted
        className="loading-video"
      />
    </div>
  );
};

export default LoadingCompo;
