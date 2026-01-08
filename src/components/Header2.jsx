import React, { useState, useEffect, useRef } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import "./Header.css";
import { FaWallet, FaUser, FaSearch } from "react-icons/fa";
import Slider from "react-slick";
import Profile from "../pages/Profile";
import offer from "../components/assets/images.jpg";
import allImg from "../components/assets/cart.png"; // ✅ FIXED (was missing)
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { BaseUrl } from "../baseURL";

const Header2 = () => {
  const [vendors, setVendors] = useState([]);
  const [selectedVendor, setSelectedVendor] = useState("");
  const [showProfile, setShowProfile] = useState(false);
  const [isClosing, setIsClosing] = useState(false);

  const [menus, setMenus] = useState([]);
  const [activeMenu, setActiveMenu] = useState("All");

  const navigate = useNavigate();
  const location = useLocation();

  const menuRef = useRef(null);
  const indicatorRef = useRef(null);

  /* =======================
     FETCH VENDORS
  ======================= */
  useEffect(() => {
    const fetchVendors = async () => {
      try {
        const res = await fetch(`${BaseUrl}/backend.php`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ fetchVendors: true }),
        });

        const data = await res.json();
        if (data.status === "success") {
          setVendors(data.vendors);
          setSelectedVendor(data.vendors[0]?.company_name || "");
        }
      } catch (err) {
        console.error("Error fetching vendors:", err);
      }
    };

    fetchVendors();
  }, []);

  /* =======================
     FETCH CATEGORIES
  ======================= */
  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const res = await fetch(`${BaseUrl}/backend.php`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ fetchCategories: true }),
        });

        const data = await res.json();

        if (data.status === "success") {
          const formattedMenus = [
            {
              id: "all",
              label: "All",
              img: allImg,
              size: 40,
            },
            ...data.categories.map((cat) => ({
              id: cat.id,
              label: cat.category,
              img: cat.upload_image
                ? `${BaseUrl}/upload/category/${cat.upload_image}`
                : allImg,
              size: 40,
            })),
          ];

          setMenus(formattedMenus);
        }
      } catch (err) {
        console.error("Category fetch error:", err);
      }
    };

    fetchCategories();
  }, []);

  /* =======================
     MENU INDICATOR
  ======================= */
  useEffect(() => {
    const menuEl = menuRef.current;
    const indicatorEl = indicatorRef.current;

    if (!menuEl || !indicatorEl || menus.length === 0) return;

    const activeIndex = menus.findIndex(
      (m) => m.label === activeMenu
    );

    const activeItem = menuEl.children[activeIndex];
    if (activeItem) {
      indicatorEl.style.width = `${activeItem.offsetWidth}px`;
      indicatorEl.style.transform = `translateX(${activeItem.offsetLeft}px)`;
    }
  }, [activeMenu, menus]);

  /* =======================
     AUTO CLOSE PROFILE ON ROUTE CHANGE
  ======================= */
  useEffect(() => {
    if (showProfile) {
      setIsClosing(true);
      setTimeout(() => {
        setShowProfile(false);
        setIsClosing(false);
      }, 300);
    }
  }, [location]);

  /* =======================
     SLIDER SETTINGS
  ======================= */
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
    }, 300);
  };

  return (
    <div className="header1">
      {/* Top Section */}
      <div className="header-top">
        <div className="header-left">
          <p className="blinkit-text">Konkn Gem</p>

          <select
            value={selectedVendor}
            onChange={(e) => setSelectedVendor(e.target.value)}
            className="form-select form-select-sm"
            style={{ minWidth: "100px" }}
          >
            {vendors.map((v) => (
              <option key={v.id} value={v.company_name}>
                {v.company_name}
              </option>
            ))}
          </select>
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
            key={menu.id}
            className={`menu-item ${
              activeMenu === menu.label ? "active" : ""
            }`}
            onClick={() => setActiveMenu(menu.label)}
          >
            {/* <img
              src={menu.img}
              alt={menu.label}
              style={{ width: menu.size, height: menu.size }}
            /> */}
            <p>{menu.label}</p>
          </div>
        ))}
        <div className="menu-indicator" ref={indicatorRef}></div>
      </div>

      {/* Offer banner */}
      <div className="offer-banner">
        <Slider {...sliderSettings} style={{ width: "80%", marginTop: "80px" }}>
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
          <div
            className={`profile-drawer ${isClosing ? "slide-out" : ""}`}
            onClick={(e) => e.stopPropagation()}
          >
            <Profile onBack={handleCloseProfile} />
          </div>
        </div>
      )}
    </div>
  );
};

export default Header2;
