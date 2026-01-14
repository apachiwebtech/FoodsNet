import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  FaUser,
  FaBell,
  FaSignOutAlt,
  FaChevronRight,
  FaKey,
} from "react-icons/fa";
import Footer from "../components/Footer.jsx";
import FloatingCartButton from "./FloatingCartButton.jsx";
import { BaseUrl } from "../baseURL.jsx";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import logo from "../components/assets/Aarya_Foods_Logo_02.png";

const ProfilePage = () => {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const user_id = localStorage.getItem("user_id");

  useEffect(() => {
    fetch(`${BaseUrl}/login.php`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "profile", user_id }),
    })
      .then((res) => res.json())
      .then((data) => {
        if (data.status) setUser(data.user);
      })
      .catch(console.error);
  }, [user_id]);

  /* LOGOUT CONFIRMATION */
  const handleLogout = () => {
    toast.info(
      <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
        <span>Are you sure you want to log out?</span>
        <div style={{ display: "flex", gap: "10px", justifyContent: "flex-end" }}>
          <button
            onClick={() => toast.dismiss()}
            style={{
              padding: "6px 12px",
              borderRadius: 6,
              border: "none",
              background: "#ccc",
              cursor: "pointer",
            }}
          >
            No
          </button>
          <button
            onClick={() => {
              toast.dismiss();
              localStorage.clear();
              navigate("/");
            }}
            style={{
              padding: "6px 12px",
              borderRadius: 6,
              border: "none",
              background: "#d32f2f",
              color: "#fff",
              cursor: "pointer",
            }}
          >
            Yes
          </button>
        </div>
      </div>,
      { autoClose: false, closeOnClick: false, closeButton: false }
    );
  };

  return (
    <div className="bg-light min-vh-100">
      <ToastContainer
        position="top-center"
        autoClose={2000}
        hideProgressBar={false}
        newestOnTop
        closeOnClick
        draggable
        pauseOnHover
        theme="colored"
      />

      {/* Header & Profile Info */}
      <div
        className="container"
        style={{
          borderBottomLeftRadius: 20,
          borderBottomRightRadius: 20,
          background: "linear-gradient(135deg, #c7edd4, #f0bfbf)",
          padding: "20px 0",
        }}
      >
        <div className="text-center">
          <div
            className="mx-auto mb-3 d-flex align-items-center justify-content-center shadow"
            style={{
              width: 90,
              height: 90,
              borderRadius: "50%",
              background: "#f3dbdb",
              fontSize: 32,
              fontWeight: "700",
              color: "#87004f",
            }}
          >
            {user
              ? `${user.firstname?.charAt(0)}${user.lastname?.charAt(0)}`.toUpperCase()
              : ""}
          </div>

          <h5 className="fw-bold mb-1">
            {user ? `${user.firstname} ${user.lastname}` : "Loading..."}
          </h5>

          <p className="text-muted mb-0">{user ? user.mobile : ""}</p>
        </div>
      </div>

      {/* Profile Options */}
      <div className="container mt-4">
        {/* Profile Info */}
        <div
          className="d-flex align-items-center shadow-sm rounded-4 p-3 mb-2"
          style={{ cursor: "pointer", background: "#fff" }}
          onClick={() => navigate("/profile-info")}
        >
          <div
            className="d-flex align-items-center justify-content-center me-3"
            style={{
              width: 45,
              height: 45,
              borderRadius: "50%",
              background: "#fff",
              color: "#87004f",
              boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
              fontSize: 18,
            }}
          >
            <FaUser />
          </div>
          <span className="flex-grow-1 fw-semibold">Profile Info</span>
          <FaChevronRight className="text-muted" />
        </div>

        {/* Orders */}
        <div
          className="d-flex align-items-center shadow-sm rounded-4 p-3 mb-2"
          style={{ cursor: "pointer", background: "#fff" }}
          onClick={() => navigate("/orderlist")}
        >
          <div
            className="d-flex align-items-center justify-content-center me-3"
            style={{
              width: 45,
              height: 45,
              borderRadius: "50%",
              background: "#fff",
              color: "#87004f",
              boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
              fontSize: 18,
            }}
          >
            <FaBell />
          </div>
          <span className="flex-grow-1 fw-semibold">Orders</span>
          <FaChevronRight className="text-muted" />
        </div>

        {/* Change Password */}
        <div
          className="d-flex align-items-center shadow-sm rounded-4 p-3 mb-2"
          style={{ cursor: "pointer", background: "#fff" }}
          onClick={() => navigate("/change-password")}
        >
          <div
            className="d-flex align-items-center justify-content-center me-3"
            style={{
              width: 45,
              height: 45,
              borderRadius: "50%",
              background: "#fff",
              color: "#87004f",
              boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
              fontSize: 18,
            }}
          >
            <FaKey />
          </div>
          <span className="flex-grow-1 fw-semibold">Change Password</span>
          <FaChevronRight className="text-muted" />
        </div>

        {/* Logout */}
        <div
          className="d-flex align-items-center shadow-sm rounded-4 p-3"
          style={{ cursor: "pointer", background: "#fff" }}
          onClick={handleLogout}
        >
          <div
            className="d-flex align-items-center justify-content-center me-3"
            style={{
              width: 45,
              height: 45,
              borderRadius: "50%",
              background: "#fff",
              color: "#d32f2f",
              boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
              fontSize: 18,
            }}
          >
            <FaSignOutAlt />
          </div>
          <span className="flex-grow-1 fw-semibold text-danger">Log Out</span>
          <FaChevronRight className="text-muted" />
        </div>
      </div>

      <FloatingCartButton />
      <Footer />
    </div>
  );
};

export default ProfilePage;
