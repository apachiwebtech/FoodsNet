import React from "react";
import "./LoadingCompo.css";
import loadingVideo from "../assets/All-product.png"; // path to your video

const LoadingCompo = ({ fullPage }) => {
  return (
    <div className={fullPage ? "loading-overlay" : "loading-inline"}>
      <img
        src={loadingVideo}
        className="loading-video"
      />
    </div>
  );
};

export default LoadingCompo;
