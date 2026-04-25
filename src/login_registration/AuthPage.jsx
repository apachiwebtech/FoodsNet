import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import logo from "../components/assets/image.png";
import { BaseUrl } from "../baseURL.jsx";
import { FaEnvelope, FaLock } from "react-icons/fa";

export default function AuthPage() {
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);



const handleLogin = async (e) => {
  e.preventDefault();

  if (!email || !password) {
    toast.error("Email and password are required");
    return;
  }

  setLoading(true);

  try {
    const response = await fetch(`${BaseUrl}/login.php`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "login", email, password }),
    });

    const data = await response.json();

    // 🔥 HANDLE FORCE LOGOUT / DEACTIVATED
    if (data.logout) {
      localStorage.clear();
      toast.error(data.message || "Account deactivated");
      setTimeout(() => navigate("/"), 1200);
      return;
    }

    // ✅ LOGIN SUCCESS
    if (data.status) {

  // 🔥 EXTRA CHECK (important)
  const check = await fetch(`${BaseUrl}/login.php`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      action: "profile",
      user_id: data.user_id
    }),
  });

  const checkData = await check.json();

  if (checkData.logout) {
    toast.error(checkData.message);
    return;
  }

  localStorage.setItem("user_id", data.user_id);
  localStorage.setItem("mobile", data.mobile);

  toast.success("Login successful 🎉");
  setTimeout(() => navigate("/home"), 1200);
}else {
      // ❌ ERROR (invalid / inactive etc.)
      toast.error(data.message || "Invalid login");
    }

  } catch (err) {
    console.error(err);
    toast.error("Server error, please try again");
  } finally {
    setLoading(false);
  }
};

  return (
    <>
      <ToastContainer position="top-center" autoClose={2000} />

      {/* PAGE BACKGROUND */}
      <div
        className="vh-100 d-flex flex-column align-items-center justify-content-center"
        style={{
          background: "linear-gradient(180deg, #c7edd4 0%, #f0bfbf 100%)",
          fontFamily: "Inter, sans-serif",
          paddingBottom: "60px",
        }}
      >
        <div style={{ width: "90%", maxWidth: 360 }}>
          {/* LOGO & HEADER */}
          <div className="text-center mb-4">
            <img
              src={logo}
              alt="Logo"
              style={{
                maxHeight: 80,
                marginBottom: 12,
                borderRadius: 12,
                boxShadow: "0 4px 15px rgba(0,0,0,0.12)",
              }}
            />
            <h4 className="fw-bold mb-1">Welcome Back</h4>
            <p style={{ fontSize: 13, color: "#444" }}>Login to continue</p>
          </div>

          {/* FORM */}
          <div
            style={{
              background: "#fff",
              borderRadius: 16,
              padding: "20px",
              boxShadow: "0 4px 15px rgba(0,0,0,0.1)",
            }}
          >
            <form onSubmit={handleLogin}>
              {/* Email */}
              <div className="mb-3">
                <label className="form-label">Email</label>
                <div className="input-group">
                  <span
                    className="input-group-text bg-light"
                    style={{ borderRadius: "8px 0 0 8px" }}
                  >
                    <FaEnvelope />
                  </span>
                  <input
                    type="email"
                    className="form-control"
                    placeholder="Enter email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    style={{ borderRadius: "0 8px 8px 0" }}
                  />
                </div>
              </div>

              {/* Password */}
              <div className="mb-4">
                <label className="form-label">Password</label>
                <div className="input-group">
                  <span
                    className="input-group-text bg-light"
                    style={{ borderRadius: "8px 0 0 8px" }}
                  >
                    <FaLock />
                  </span>
                  <input
                    type="password"
                    className="form-control"
                    placeholder="Enter password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    style={{ borderRadius: "0 8px 8px 0" }}
                  />
                </div>
              </div>

              {/* BUTTON */}
              <button
                type="submit"
                disabled={loading}
                style={{
                  background: "#ff3b3b",
                  color: "#fff",
                  width: "100%",
                  padding: "12px",
                  borderRadius: 25,
                  fontWeight: 600,
                  boxShadow: "0 4px 10px rgba(255,59,59,0.35)",
                }}
              >
                {loading ? (
                  <>
                    <span
                      className="spinner-border spinner-border-sm me-2"
                      role="status"
                    ></span>
                    Logging in...
                  </>
                ) : (
                  "Login"
                )}
              </button>
            </form>
          </div>
        </div>

      </div>
    </>
  );
}
