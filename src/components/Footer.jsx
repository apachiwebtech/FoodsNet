import React from "react";
import { FaHome, FaShoppingBag, FaThLarge, FaUser } from "react-icons/fa";
import { useNavigate, useLocation } from "react-router-dom";


const Footer = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const menuItems = [
    { icon: <FaHome />, path: "/home" },
    { icon: <FaThLarge />, path: "/category" },
    { icon: <FaShoppingBag />, path: "/orderlist" },
    { icon: <FaUser />, path: "/profile" },
  ];

  return (
    <div
      className="position-fixed w-100 d-flex justify-content-around align-items-center"
      style={{
        bottom: 0,
        height: "60px",
        paddingBottom: "env(safe-area-inset-bottom)", // ✅ Android nav safe
        backgroundColor: "#FFE9E1",
        borderTopLeftRadius: 16,
        borderTopRightRadius: 16,
        zIndex: 1000,
        boxShadow: "0 -2px 10px rgba(0,0,0,0.1)",
      }}
    >
      {menuItems.map((item, index) => {
        const isActive = location.pathname.startsWith(item.path);

        return (
          <div
            key={index}
            onClick={() => navigate(item.path)}
            style={{
              width: 44,
              height: 44,
              borderRadius: "50%",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              cursor: "pointer",
              backgroundColor: isActive ? "#ff3b3b" : "transparent",
              color: isActive ? "#fff" : "#ff3b3b",
              fontSize: 20,
              transition: "all 0.2s ease",
            }}
          >
            {item.icon}
          </div>
        );
      })}
    </div>
  );
};

export default Footer;
