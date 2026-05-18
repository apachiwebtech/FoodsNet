import { BrowserRouter, Route, Routes, Navigate } from "react-router-dom";
import React, { useEffect, useState } from "react";
import "./App.css";

import AuthPage from "./login_registration/AuthPage";
import Homepage from "./pages/Homepage";
import Profile from "./pages/Profile";
import Cartpage from "./pages/Cartpage";
import OrderList from "./pages/OrderList";
import CategoryPage from "./pages/CategoryPage";
import Wishlist from "./pages/Wishlist";
import OrderSummary from "./pages/OrderSummary";
import MyAddresses from "./pages/MyAddresses";
import ProductDetailsPage from "./pages/productdetails/ProductDetailsPage";
import OrderDetails from "./pages/OrderDetails";
import ProfileInfo from "./pages/profileinfo";
import ChangePassword from "./pages/changepassword";
import PaymentSuccess from "./pages/PaymentSuccess";
import CommissionDashboard from "./pages/CommissionDashboard";
import About from "./pages/About";
import BackButtonHandler from "./BackButtonHandler";
import DeepLinkHandler from "./DeepLinkHandler";

import { Capacitor } from "@capacitor/core";
import { App as CapApp } from "@capacitor/app";
import { StatusBar, Style } from "@capacitor/status-bar";

import { BaseUrl, version } from "./baseURL";

// 🔒 Protect routes
const ProtectedRoute = ({ children }) => {
  const [loading, setLoading] = React.useState(true);
  const [isValid, setIsValid] = React.useState(false);

  useEffect(() => {
    const checkUser = async () => {
      const user_id = localStorage.getItem("user_id");

      if (!user_id) {
        setIsValid(false);
        setLoading(false);
        return;
      }

      try {
        const res = await fetch(`${BaseUrl}/login.php`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            action: "profile",
            user_id,
          }),
        });

        const data = await res.json();

        // 🔥 If backend says logout
        if (data.logout) {
          localStorage.clear();
          setIsValid(false);
        } else if (data.status) {
          setIsValid(true);
        } else {
          setIsValid(false);
        }
      } catch (err) {
        console.error(err);
        setIsValid(false);
      } finally {
        setLoading(false);
      }
    };

    checkUser();
  }, []);

  if (loading) return null; // or loader

  return isValid ? children : <Navigate to="/" replace />;
};

// 🚫 Prevent login page if already logged in
const PreventAuthAccess = ({ children }) => {
  const user = localStorage.getItem("user_id");
  return user ? <Navigate to="/home" replace /> : children;
};

function App() {
  const [updateRequired, setUpdateRequired] = useState(false);
  const [downloadLink, setDownloadLink] = useState("");
  const [forceLogout, setForceLogout] = useState(false);
  const [logoutMessage, setLogoutMessage] = useState("");

  // useEffect(() => {
  //   const interval = setInterval(async () => {
  //     const user_id = localStorage.getItem("user_id");
  //     if (!user_id) return;

  //     try {
  //       const res = await fetch(`${BaseUrl}/login.php`, {
  //         method: "POST",
  //         headers: { "Content-Type": "application/json" },
  //         body: JSON.stringify({
  //           action: "profile",
  //           user_id,
  //         }),
  //       });

  //       const data = await res.json();

  //       if (data.logout) {
  //         setLogoutMessage(data.message || "Account deactivated");
  //         setForceLogout(true);
  //       }
  //     } catch (err) {
  //       console.error(err);
  //     }
  //   }, 5000); 

  //   return () => clearInterval(interval);
  // }, []);
  /* ================= VERSION CHECK ================= */
  // useEffect(() => {
  //   fetch(`${BaseUrl}/backend.php`, {
  //     method: "POST",
  //     headers: { "Content-Type": "application/json" },
  //     body: JSON.stringify({
  //       getVersion: true,
  //       currentversion: version,
  //     }),
  //   })
  //     .then((res) => res.json())
  //     .then((data) => {
  //       if (data.status && !data.same) {
  //         setUpdateRequired(true);
  //         setDownloadLink(data.download_link || `${BaseUrl}/../download.php`);
  //       }
  //     })
  //     .catch(() => {});
  // }, []);

  /* ================= STATUS BAR ================= */
  useEffect(() => {
    if (!Capacitor.isNativePlatform()) return;

    const applyStatusBar = (isDark) => {
      StatusBar.setOverlaysWebView({ overlay: false });

      if (isDark) {
        StatusBar.setBackgroundColor({ color: "#000000" });
        StatusBar.setStyle({ style: Style.Dark });
      } else {
        StatusBar.setBackgroundColor({ color: "#ffffff" });
        StatusBar.setStyle({ style: Style.Light });
      }
    };

    const media = window.matchMedia("(prefers-color-scheme: dark)");
    const listener = (e) => applyStatusBar(e.matches);

    applyStatusBar(media.matches);
    media.addEventListener("change", listener);

    return () => media.removeEventListener("change", listener);
  }, []);

  /* ================= BLOCK BACK BUTTON ================= */
  useEffect(() => {
    if (!updateRequired) return;

    const handler = async () => {
      if (Capacitor.isNativePlatform()) {
        await CapApp.exitApp();
      }
    };

    CapApp.addListener("backButton", handler);

    return () => {
      CapApp.removeAllListeners();
    };
  }, [updateRequired]);

  return (
    <div style={{ width: "100%" }}>
      <BrowserRouter>
        {/* {forceLogout && (
          <div
            style={{
              position: "fixed",
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              background: "rgba(0,0,0,0.5)",
              zIndex: 999999,
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
            }}
          >
            <div
              style={{
                width: "90%",
                maxWidth: 320,
                background: "#fff",
                borderRadius: 12,
                padding: 20,
                textAlign: "center",
                position: "relative",
              }}
            >
            
              <span
                onClick={() => {
                  localStorage.clear();
                  window.location.href = "/";
                }}
                style={{
                  position: "absolute",
                  top: 10,
                  right: 15,
                  cursor: "pointer",
                  fontSize: 18,
                  color: "#999",
                }}
              >
                ✕
              </span>

              <h5 style={{ marginBottom: 10 }}>Account Deactivated</h5>

              <p style={{ fontSize: 14, color: "#555" }}>{logoutMessage}</p>

              <button
                onClick={() => {
                  localStorage.clear();
                  window.location.href = "/";
                }}
                style={{
                  marginTop: 15,
                  width: "100%",
                  padding: "10px",
                  background: "#d32f2f",
                  color: "#fff",
                  border: "none",
                  borderRadius: 6,
                  fontWeight: 600,
                }}
              >
                Logout
              </button>
            </div>
          </div>
        )} */}
        {/* ================= UPDATE MODAL ================= */}
        {/* {updateRequired && (
          <div
            style={{
              position: "fixed",
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              background: "transparent",
              zIndex: 99999,
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              padding: 20,
            }}
          >
            <div
              style={{
                width: "100%",
                maxWidth: 350,
                background: "#fff",
                borderRadius: 16,
                padding: 20,
                textAlign: "center",
                position: "relative",
                boxShadow: "0 10px 30px rgba(0,0,0,0.25)",
              }}
            >
    
              <span
                onClick={async () => {
                  if (Capacitor.isNativePlatform()) {
                    await CapApp.exitApp();
                  } else {
                    window.close();
                  }
                }}
                style={{
                  position: "absolute",
                  top: 10,
                  right: 15,
                  fontSize: 18,
                  cursor: "pointer",
                  color: "#999",
                }}
              >
                ✕
              </span>

              <h5 style={{ marginBottom: 10 }}>Update Required</h5>

              <p style={{ fontSize: 14, color: "#555" }}>
                Your app version is outdated.
                <br />
                Please update to continue.
              </p>

              <button
                onClick={async () => {
                  if (Capacitor.isNativePlatform()) {
                    const { Browser } = await import("@capacitor/browser");
                    await Browser.open({ url: downloadLink });
                  } else {
                    window.open(downloadLink, "_blank");
                  }
                }}
                style={{
                  marginTop: 15,
                  width: "100%",
                  padding: "12px",
                  background: "#d32f2f",
                  color: "#fff",
                  border: "none",
                  borderRadius: 8,
                  fontWeight: 600,
                  cursor: "pointer",
                  fontSize: 15,
                }}
              >
                Update Now
              </button>
            </div>
          </div>
        )} */}

        {/* ================= APP ROUTES (BLOCK WHEN UPDATE REQUIRED) ================= */}
        {!updateRequired && (
          <>
            <BackButtonHandler />
            <DeepLinkHandler />

            <Routes>
              <Route
                path="/"
                element={
                  <PreventAuthAccess>
                    <AuthPage />
                  </PreventAuthAccess>
                }
              />

              <Route
                path="/home"
                element={
                  <ProtectedRoute>
                    <Homepage />
                  </ProtectedRoute>
                }
              />

              <Route
                path="/category"
                element={
                  <ProtectedRoute>
                    <CategoryPage />
                  </ProtectedRoute>
                }
              />

              <Route
                path="/About"
                element={
                  <ProtectedRoute>
                    <About />
                  </ProtectedRoute>
                }
              />

              <Route
                path="/profile"
                element={
                  <ProtectedRoute>
                    <Profile />
                  </ProtectedRoute>
                }
              />

              <Route path="/profileinfo" element={<ProfileInfo />} />
              <Route path="/changepassword" element={<ChangePassword />} />
              <Route path="/paymentsuccess" element={<PaymentSuccess />} />

              <Route
                path="/cartpage"
                element={
                  <ProtectedRoute>
                    <Cartpage />
                  </ProtectedRoute>
                }
              />

              <Route
                path="/orderlist"
                element={
                  <ProtectedRoute>
                    <OrderList />
                  </ProtectedRoute>
                }
              />

              <Route
                path="/orderdetails/:id"
                element={
                  <ProtectedRoute>
                    <OrderDetails />
                  </ProtectedRoute>
                }
              />

              <Route
                path="/commission"
                element={
                  <ProtectedRoute>
                    <CommissionDashboard />
                  </ProtectedRoute>
                }
              />

              <Route
                path="/wishlist"
                element={
                  <ProtectedRoute>
                    <Wishlist />
                  </ProtectedRoute>
                }
              />

              <Route
                path="/ordersummary"
                element={
                  <ProtectedRoute>
                    <OrderSummary />
                  </ProtectedRoute>
                }
              />

              <Route
                path="/myaddresses"
                element={
                  <ProtectedRoute>
                    <MyAddresses />
                  </ProtectedRoute>
                }
              />

              <Route
                path="/product/:id"
                element={
                  <ProtectedRoute>
                    <ProductDetailsPage />
                  </ProtectedRoute>
                }
              />
            </Routes>
          </>
        )}
      </BrowserRouter>
    </div>
  );
}

export default App;
