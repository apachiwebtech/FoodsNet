import React, { useState, useEffect } from "react";
import { FaHome, FaThLarge } from "react-icons/fa";
import { FaHeart } from "react-icons/fa6";
import { useNavigate, useLocation } from "react-router-dom";
import Loading from "../components/loading/LoadingCompo";
import "./Footer.css";

const Footer = () => {
  const [active, setActive] = useState(0);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const menuItems = [
    { icon: <FaHome />, label: "Home", path: "/home" },
    { icon: <FaThLarge />, label: "Category", path: "/category" },
    { icon: <FaHeart />, label: "Wishlist", path: "/wishlist" },
  ];

  // ✅ Sync active state with current route
  useEffect(() => {
    const currentIndex = menuItems.findIndex(
      (item) => item.path === location.pathname
    );
    if (currentIndex !== -1) {
      setActive(currentIndex);
    }
  }, [location.pathname]);

  const handleClick = (index) => {
    setActive(index);

    // ✅ Add "Wishlist" also to show loader
    if (
      menuItems[index].label === "Caegory" ||
      menuItems[index].label === "Hme" ||
      menuItems[index].label === "Wishlist"
    ) {
      setLoading(true);
      setTimeout(() => {
        navigate(menuItems[index].path);
        setLoading(false);
      }, 1500);
    } else {
      navigate(menuItems[index].path);
    }
  };

  return (
    <>
      {/* ✅ Loader overlay */}
      {loading && (
        <div className="loader-overlay">
          <Loading fullPage />
        </div>
      )}

      {/* Footer with active icon */}
      <div className="nav-bar">
        {menuItems.map((item, index) => (
          <div
            key={index}
            className={`nav-item ${active === index ? "active" : ""}`}
            onClick={() => handleClick(index)}
          >
            <div className="icon">{item.icon}</div>
          </div>
        ))}
      </div>
    </>
  );
};

export default Footer;
