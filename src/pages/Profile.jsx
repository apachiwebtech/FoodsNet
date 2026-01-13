import React, { useEffect, useState } from "react";
import {
  FaBell,
  FaChevronRight,
  FaSignOutAlt,
} from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import { BaseUrl } from "../baseURL.jsx";

const Profile = ({ onBack }) => {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);

  const user_id = localStorage.getItem("user_id");

  useEffect(() => {
    fetch(`${BaseUrl}/login.php`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        action: "profile",
        user_id: user_id,
      }),
    })
      .then((res) => res.json())
      .then((data) => {
        if (data.status) setUser(data.user);
      })
      .catch(console.error);
  }, [user_id]);

  const handleLogout = () => {
    localStorage.clear();
    navigate("/");
  };

  return (
    <div
      className="min-vh-100"
      style={{
        background: "linear-gradient(to bottom,#fcaeb4,#faf4f1 50%)",
        fontFamily: "Inter, sans-serif",
      }}
    >
      {/* Header */}
      <div
        className="position-relative text-center"
        style={{
          background: "linear-gradient(135deg,#87004f,#b10065)",
          padding: "40px 0 30px",
          borderBottomLeftRadius: 30,
          borderBottomRightRadius: 30,
        }}
      >
        {/* Back */}
        <button
          className="position-absolute top-0 start-0 m-3"
          onClick={() => navigate(-1)}
          style={{
            width: 36,
            height: 36,
            borderRadius: "50%",
            border: "none",
            background: "#fff",
            boxShadow: "0 3px 8px rgba(0,0,0,0.12)",
            cursor: "pointer",
          }}
        >
         <i className="bi bi-arrow-left"></i>
        </button>

        {/* Avatar */}
        <div
          className="mx-auto mb-2 d-flex align-items-center justify-content-center shadow"
          style={{
            width: 90,
            height: 90,
            borderRadius: "50%",
            background: "#fff",
            fontSize: 36,
          }}
        >
          👤
        </div>

        <h5 className="fw-bold text-white mb-1">
          {user ? `${user.firstname} ${user.lastname}` : "Loading..."}
        </h5>
        <p className="text-white-50 mb-0">
          {user ? user.mobile : ""}
        </p>
      </div>

      {/* Info Card */}
      <div className="container mt-4">
        <div className="card border-0 shadow rounded-4">
          <div className="card-body">

            {/* Orders */}
            <div
              className="d-flex align-items-center py-3 border-bottom"
              style={{ cursor: "pointer" }}
              onClick={() => navigate("/orderlist")}
            >
              <div
                className="d-flex align-items-center justify-content-center me-3 shadow"
                style={{
                  width: 36,
                  height: 36,
                  borderRadius: "50%",
                  background: "#fff",
                  color: "#87004f",
                }}
              >
                <FaBell />
              </div>

              <span className="flex-grow-1 fw-medium">
                Orders
              </span>

              <FaChevronRight className="text-muted" />
            </div>

            {/* Logout */}
            <div
              className="d-flex align-items-center py-3"
              style={{ cursor: "pointer" }}
              onClick={handleLogout}
            >
              <div
                className="d-flex align-items-center justify-content-center me-3 shadow"
                style={{
                  width: 36,
                  height: 36,
                  borderRadius: "50%",
                  background: "#fff",
                  color: "#d32f2f",
                }}
              >
                <FaSignOutAlt />
              </div>

              <span className="flex-grow-1 fw-medium text-danger">
                Log Out
              </span>

              <FaChevronRight className="text-muted" />
            </div>

          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
