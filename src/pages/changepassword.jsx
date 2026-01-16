import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import Footer from "../components/Footer";
import FloatingCartButton from "./FloatingCartButton";
import { BaseUrl } from "../baseURL";
import { FaArrowLeft } from "react-icons/fa";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const ChangePassword = () => {
  const navigate = useNavigate();
  const user_id = localStorage.getItem("user_id");

  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [loading, setLoading] = useState(false);

  // Function to actually change the password
  const submitPassword = () => {
    setLoading(true);

    fetch(`${BaseUrl}/backend.php`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        action: "changePassword",
        user_id,
        newpassword: password,
      }),
    })
      .then((res) => res.json())
      .then((data) => {
        if (data.status) {
          toast.success(data.message || "Password changed successfully 🎉");
          setTimeout(() => navigate("/profile"), 1200);
        } else {
          toast.error(data.message || "Something went wrong");
        }
        setLoading(false);
      })
      .catch(() => {
        toast.error("Server error, please try again");
        setLoading(false);
      });
  };

  // Function to show confirmation toast
  const askConfirmation = () => {
    toast.info(
      <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
        <span>Are you sure you want to change your password?</span>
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
              submitPassword();
            }}
            style={{
              padding: "6px 12px",
              borderRadius: 6,
              border: "none",
              background: "#ff3b3b",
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

  const handleSubmit = (e) => {
    e.preventDefault();
    if (password !== confirm) {
      toast.error("Passwords do not match");
      return;
    }

    askConfirmation(); // Show toast confirmation instead of window.confirm
  };

  return (
    <div
      className="min-vh-100"
      style={{ background: "#f8f9fa", fontFamily: "Inter, sans-serif", paddingBottom: 80 }}
    >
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

      {/* ================= HEADER ================= */}
         <div
        className="position-fixed top-0 start-0 w-100 d-flex flex-column align-items-center"
        style={{
          background: "linear-gradient(135deg, #c7edd4, #f0bfbf)",
          paddingTop: "calc(20px + env(safe-area-inset-top))", // safe area top5
          paddingBottom: 16,
          zIndex: 1000,
          boxShadow: "0 4px 10px rgba(0,0,0,0.08)",
          borderBottomLeftRadius: 22,
          borderBottomRightRadius: 22,
        }}
      >
        {/* Back Button */}
        <button
           onClick={() => navigate(-1)}
          style={{
            position: "absolute",
            left: 16,
            top: "50%", // vertically center
            transform: "translateY(-50%)",
            width: 36,
            height: 36,
            borderRadius: "50%",
            border: "none",
            background: "#fff",
            color: "#ff3b3b",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            boxShadow: "0 3px 8px rgba(0,0,0,0.12)",
            cursor: "pointer",
          }}
        >
          <FaArrowLeft />
        </button>

        {/* Title */}
        <h4
          className="fw-bold m-0 text-center"
          style={{
            padding: "0 60px", // space for back button
            whiteSpace: "nowrap",
            overflow: "hidden",
            textOverflow: "ellipsis",
            fontSize: "1.1rem",
          }}
        >
        Change Password
        </h4>
      </div>

      {/* Spacer div so content doesn’t overlap the fixed header */}
      <div style={{ height: "calc(60px + env(safe-area-inset-top))" }} />

      {/* ================= FORM ================= */}
      <div className="container" style={{ paddingTop: 130 }}>
        <form className="bg-white p-4 rounded-4 shadow-sm" onSubmit={handleSubmit}>
          <div className="mb-3">
            <label>New Password</label>
            <input
              type="password"
              className="form-control"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          <div className="mb-3">
            <label>Confirm Password</label>
            <input
              type="password"
              className="form-control"
              value={confirm}
              onChange={(e) => setConfirm(e.target.value)}
              required
            />
          </div>

          <button
            type="submit"
            className="btn w-100 mt-3"
            style={{
              background: "#ff3b3b",
              color: "#fff",
              borderRadius: 25,
              padding: "10px",
              fontWeight: 600,
              boxShadow: "0 4px 10px rgba(255,59,59,0.35)",
            }}
            disabled={loading}
          >
            {loading ? "Submitting..." : "Submit"}
          </button>
        </form>
      </div>

      <FloatingCartButton />
      <Footer />
    </div>
  );
};

export default ChangePassword;
