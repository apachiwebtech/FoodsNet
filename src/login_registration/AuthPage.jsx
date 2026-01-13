import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import logo from "../components/assets/image.png";
import { BaseUrl } from "../baseURL.jsx";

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
        body: JSON.stringify({
          action: "login",
          email,
          password,
        }),
      });

      const data = await response.json();

      if (data.status) {
        localStorage.setItem("user_id", data.user_id);
        localStorage.setItem("mobile", data.mobile);
        toast.success("Login successful 🎉");

        setTimeout(() => {
          navigate("/home");
        }, 1200);
      } else {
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

      <div className="container-fluid min-vh-100 d-flex align-items-center justify-content-center bg-primary bg-opacity-10">
        <div className="row w-100 justify-content-center">
          <div className="col-11 col-sm-8 col-md-5 col-lg-4">

            <div className="card shadow-lg border-0 rounded-4">
              <div className="card-body p-4 p-md-5">

                {/* Logo */}
                <div className="text-center mb-4">
                  <img
                    src={logo}
                    alt="Logo"
                    className="img-fluid mb-3"
                    style={{ maxHeight: "90px" }}
                  />
                  <h4 className="fw-bold">Welcome Back</h4>
                  <p className="text-muted small">
                    Login to continue
                  </p>
                </div>

                <form onSubmit={handleLogin}>
                  {/* Email */}
                  <div className="mb-3">
                    <label className="form-label">Email</label>
                    <div className="input-group">
                      <span className="input-group-text bg-light">
                        <i className="bi bi-envelope"></i>
                      </span>
                      <input
                        type="email"
                        className="form-control"
                        placeholder="Enter email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                      />
                    </div>
                  </div>

                  {/* Password */}
                  <div className="mb-4">
                    <label className="form-label">Password</label>
                    <div className="input-group">
                      <span className="input-group-text bg-light">
                        <i className="bi bi-lock"></i>
                      </span>
                      <input
                        type="password"
                        className="form-control"
                        placeholder="Enter password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                      />
                    </div>
                  </div>

                  {/* Button */}
                  <button
                    type="submit"
                    className="btn btn-primary w-100 py-2 fw-semibold rounded-3"
                    disabled={loading}
                  >
                    {loading ? (
                      <>
                        <span
                          className="spinner-border spinner-border-sm me-2"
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
        </div>
      </div>
    </>
  );
}
