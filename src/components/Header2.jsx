import React, { useState, useEffect, useRef } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import "./Header.css";
import { FaWallet, FaUser, FaSearch } from "react-icons/fa";
import Slider from "react-slick";
import Profile from "../pages/Profile"; 
import offer from "../assets/images.jpg";
import m1 from "../assets/newimg/—Pngtree—cashew nuts clipart - isolated_16395954.png";
import m2 from "../assets/newimg/papadnew.png";
import m3 from "../assets/newimg/sweets.png";
import m4 from "../assets/newimg/Syrups-and-Juices.png";
import m5 from "../assets/newimg/cart.png";
import m6 from "../assets/cart.png";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";


const Header2 = () => {
  // const user_id = localStorage.getItem("user_id");
  // console.log("User ID:", user_id);
  const [showProfile, setShowProfile] = useState(false);
  const [isClosing, setIsClosing] = useState(false);
  const navigate = useNavigate();
  const location = useLocation(); // ✅ to detect route change

  const menus = [
    { img: m5, label: "All", size: 40 },
    { img: m1, label: "Flavoured Cashews", size: 40 },
    { img: m2, label: "Papads", size: 40 },
    { img: m3, label: "Sweets", size: 40 },
    { img: m4, label: "Syrups and Juices", size: 40 },
    { img: m6, label: "More", size: 40 },
  ];

  const [activeMenu, setActiveMenu] = useState("All");
  const menuRef = useRef(null);
  const indicatorRef = useRef(null);

  // Automatically close profile overlay if route changes
  useEffect(() => {
    if (showProfile) {
      setIsClosing(true);
      setTimeout(() => {
        setShowProfile(false);
        setIsClosing(false);
      }, 300); // match animation duration
    }
  }, [location]); // 🔑 trigger whenever route changes

  useEffect(() => {
    const menuEl = menuRef.current;
    const indicatorEl = indicatorRef.current;
    if (menuEl && indicatorEl) {
      const activeIndex = menus.findIndex((m) => m.label === activeMenu);
      const activeItem = menuEl.children[activeIndex];
      if (activeItem) {
        const { offsetLeft, offsetWidth } = activeItem;
        indicatorEl.style.width = `${offsetWidth}px`;
        indicatorEl.style.transform = `translateX(${offsetLeft}px)`;
      }
    }
  }, [activeMenu, menus]);

  const sliderSettings = {
    dots: true,
    infinite: true,
    speed: 600,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 4000,
    arrows: false,
  };

  const handleCloseProfile = () => {
    setIsClosing(true);
    setTimeout(() => {
      setShowProfile(false);
      setIsClosing(false);
    }, 350); 
  };

  return (
    <div className="header1">
      {/* Top Section */}
      <div className="header-top">
        <div className="header-left">
          <p className="blinkit-text">Konkn Gem</p>
          <h2 className="time-text" style={{ border: "none", boxShadow: "none", textAlign: "left" }}>
            14 minutes
          </h2>
          <p className="location-text">Ram Nagar, Goregaon, Konkan ▼</p>
        </div>

        <div className="header-right">
          <div className="wallet">
            <FaWallet className="wallet-icon" />
            <span>₹0</span>
          </div>
          <button className="user-btn" onClick={() => setShowProfile(true)}>
            <FaUser className="user-icon" />
          </button>
        </div>
      </div>

      {/* Search Bar */}
      <div className="search-bar">
        <FaSearch className="search-icon" />
        <input type="text" placeholder='Search "20000 mah powerbank"' />
      </div>

      {/* Menu */}
      <div className="menu" ref={menuRef}>
        {menus.map((menu) => (
          <div
            key={menu.label}
            className={`menu-item ${activeMenu === menu.label ? "active" : ""}`}
            onClick={() => setActiveMenu(menu.label)}
          >
            <img src={menu.img} alt={menu.label} style={{ width: `${menu.size}px`, height: `${menu.size}px` }} />
            <p>{menu.label}</p>
          </div>
        ))}
        <div className="menu-indicator" ref={indicatorRef}></div>
      </div>

      {/* Offer banner */}
      <div className="offer-banner">
        <Slider {...sliderSettings} style={{ width: "80%", marginTop: "80px", marginRight: "5px" }}>
          {[offer, offer, offer, offer].map((img, i) => (
            <div key={i} className="offer-cards">
              <img src={img} alt={`Offer ${i + 1}`} />
            </div>
          ))}
        </Slider>
      </div>

      {/* Profile overlay */}
      {showProfile && (
        <div className="profile-overlay" onClick={handleCloseProfile}>
          <div className={`profile-drawer ${isClosing ? "slide-out" : ""}`} onClick={(e) => e.stopPropagation()}>
            <Profile onBack={handleCloseProfile} />
          </div>
        </div>
      )}
    </div>
  );
};

export default Header2;
