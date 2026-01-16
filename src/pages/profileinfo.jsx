import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaArrowLeft } from "react-icons/fa";
import Footer from "../components/Footer";
import FloatingCartButton from "./FloatingCartButton";
import { BaseUrl } from "../baseURL";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const ProfileInfo = () => {
  const navigate = useNavigate();
  const user_id = localStorage.getItem("user_id");

  const [form, setForm] = useState({
    firstname: "",
    lastname: "",
    mobile: "",
    email: "",
    address: "",
    state: "",
    city: "",
    pincode: "",
    gender: "",
  });

  const [loading, setLoading] = useState(false);

  /* FETCH PROFILE */
  useEffect(() => {
    fetch(`${BaseUrl}/backend.php`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "profile", user_id }),
    })
      .then((res) => res.json())
      .then((data) => {
        if (data.status) {
          setForm({
            firstname: data.user.firstname || "",
            lastname: data.user.lastname || "",
            mobile: data.user.mobile || "",
            email: data.user.email || "",
            address: data.user.address || "",
            state: data.user.statename || "",
            city: data.user.city || "",
            pincode: data.user.pincode || "",
            gender: data.user.gender || "",
          });
        }
      });
  }, [user_id]);

  /* INPUT HANDLER */
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const isValidMobile = (mobile) => {
  const mobileRegex = /^[6-9]\d{9}$/;
  return mobileRegex.test(mobile);
};


  /* UPDATE PROFILE */
  const handleSubmit = (e) => {
    e.preventDefault();

    if (!isValidMobile(form.mobile)) {
    toast.error("Please enter a valid 10-digit mobile number");
    return;
  }
  
    setLoading(true);

    fetch(`${BaseUrl}/backend.php`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ action: "updateProfile", user_id, ...form }),
    })
      .then((res) => res.json())
      .then((data) => {
        if (data.status) {
          toast.success(data.message || "Profile updated successfully 🎉");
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
  className="position-fixed text-center"
  style={{
    top: 0,
    left: 0,
    right: 0,
    background: "linear-gradient(135deg, #c7edd4, #f0bfbf)",
    paddingTop: "calc(28px + env(safe-area-inset-top))", // <-- add safe area
    paddingBottom: 28,
    color: "#222",
    borderBottomLeftRadius: 22,
    borderBottomRightRadius: 22,
    zIndex: 1000,
    boxShadow: "0 4px 10px rgba(0,0,0,0.08)",
  }}
>
  <button
     onClick={() => navigate(-1)}
    style={{
      position: "absolute",
      top: "calc(18px + env(safe-area-inset-top))", // <-- safe area
      left: 16,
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
  <h4 className="fw-bold m-0">Profile Info</h4>
</div>


      {/* ================= FORM ================= */}
      <div className="container" style={{ paddingTop: 100 }}>
        <form
          onSubmit={handleSubmit}
          className="bg-white p-4 rounded-4 shadow-sm"
        >
          <div className="row g-3">
            <div className="col-6">
              <label>First Name</label>
              <input
                type="text"
                className="form-control"
                name="firstname"
                value={form.firstname}
                onChange={handleChange}
                required
              />
            </div>
            <div className="col-6">
              <label>Last Name</label>
              <input
                type="text"
                className="form-control"
                name="lastname"
                value={form.lastname}
                onChange={handleChange}
                required
              />
            </div>
            <div className="col-6">
              <label>Mobile</label>
              <input
  type="tel"
  className="form-control"
  name="mobile"
  value={form.mobile}
  maxLength={10}
  inputMode="numeric"
  pattern="[0-9]*"
  onChange={(e) => {
    const value = e.target.value.replace(/\D/g, "");
    setForm({ ...form, mobile: value });
  }}
  required
/>

            </div>
            <div className="col-6">
              <label>Email</label>
              <input
                type="email"
                className="form-control"
                value={form.email}
                readOnly
              />
            </div>
            <div className="col-12">
              <label>Address</label>
              <textarea
                className="form-control"
                name="address"
                value={form.address}
                onChange={handleChange}
              />
            </div>
            <div className="col-4">
              <label>State</label>
              <input
                type="text"
                className="form-control"
                name="state"
                value={form.state}
                onChange={handleChange}
              />
            </div>
            <div className="col-4">
              <label>City</label>
              <input
                type="text"
                className="form-control"
                name="city"
                value={form.city}
                onChange={handleChange}
              />
            </div>
            <div className="col-4">
              <label>Pincode</label>
              <input
                type="text"
                className="form-control"
                name="pincode"
                value={form.pincode}
                onChange={handleChange}
              />
            </div>
            <div className="col-12">
              <label>Gender</label>
              <select
                className="form-control"
                name="gender"
                value={form.gender}
                onChange={handleChange}
              >
                <option value="">Select Gender</option>
                <option value="1">Male</option>
                <option value="2">Female</option>
                <option value="3">Unisex</option>
              </select>
            </div>
          </div>

          <button
            type="submit"
            className="btn w-100 mt-4"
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
            {loading ? "Updating..." : "Update Profile"}
          </button>
        </form>
      </div>

      <FloatingCartButton />
      <Footer />
    </div>
  );
};

export default ProfileInfo;
