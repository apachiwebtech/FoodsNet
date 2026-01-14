import React, { useState, useEffect } from "react";
import { FaHome, FaThLarge, FaUser } from "react-icons/fa";
import { useNavigate, useLocation } from "react-router-dom";

const Footer = () => {
  const [active, setActive] = useState(0);
  const navigate = useNavigate();
  const location = useLocation();

  const menuItems = [
    { icon: <FaHome />, label: "Home", path: "/home" },
    { icon: <FaThLarge />, label: "Category", path: "/category" },
    { icon: <FaUser />, label: "Profile", path: "/profile" },
  ];

  // Sync active state with current route
  useEffect(() => {
    const currentIndex = menuItems.findIndex(
      (item) => item.path === location.pathname
    );
    if (currentIndex !== -1) setActive(currentIndex);
  }, [location.pathname]);

  const handleClick = (index) => {
    setActive(index);
    navigate(menuItems[index].path);
  };

  return (
    <div
      className="d-flex justify-content-around align-items-center position-fixed bottom-0 w-100 shadow-sm"
      style={{
        backgroundColor: "#FFE9E1",
        height: "60px",
        borderTopLeftRadius: "15px",
        borderTopRightRadius: "15px",
        paddingBottom: "6px",
        zIndex: 100,
      }}
    >
      {menuItems.map((item, index) => {
        const isActive = index === active;
        return (
          <div
            key={index}
            className="d-flex justify-content-center align-items-center"
            onClick={() => handleClick(index)}
            style={{
              cursor: "pointer",
              position: "relative",
              transition: "all 0.3s",
            }}
          >
            <div
              className="d-flex justify-content-center align-items-center"
              style={{
                width: "45px",
                height: "45px",
                borderRadius: "50%",
                backgroundColor: isActive ? "#006a25" : "transparent",
                color: isActive ? "#fff" : "#ff3b3b",
                boxShadow: isActive ? "0 5px 15px rgba(0,0,0,0.3)" : "none",
                fontSize: "22px",
                transform: isActive ? "translateY(-10px)" : "translateY(0)",
                transition: "all 0.3s ease-in-out",
              }}
            >
              {item.icon}
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default Footer;
