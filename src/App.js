import {
  BrowserRouter,
  Route,
  Routes,
  Navigate,
  useNavigate,
} from "react-router-dom";
import React, { useEffect } from "react";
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
import BackButtonHandler from "./BackButtonHandler";
import { Capacitor } from "@capacitor/core";
import { StatusBar } from "@capacitor/status-bar";
import CommissionDashboard from "./pages/CommissionDashboard";
import UrlListener from "./UrlListener";
// 🔒 Protect pages (require login)
const ProtectedRoute = ({ children }) => {
  const user = localStorage.getItem("user_id");
  return user ? children : <Navigate to="/" replace />;
};

// 🚫 Prevent logged-in user from visiting login page
const PreventAuthAccess = ({ children }) => {
  const user = localStorage.getItem("user_id");
  return user ? <Navigate to="/home" replace /> : children;
};

function App() {
  
  
  useEffect(() => {
    if (Capacitor.isNativePlatform()) {
      StatusBar.setOverlaysWebView({ overlay: false }); // solid bar
      StatusBar.setBackgroundColor({ color: "#000000" }); // always black
      StatusBar.setStyle({ style: "DARK" }); // icons/text white
    }
  }, []);


  return (
    <div style={{ width: "100%" }}>
      <BrowserRouter>
        <BackButtonHandler />

        <Routes>
          {/* Login Page */}
          <Route
            path="/"
            element={
              <PreventAuthAccess>
                <AuthPage />
              </PreventAuthAccess>
            }
          />

          {/* Protected Routes */}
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
            path="/profile"
            element={
              <ProtectedRoute>
                <Profile />
              </ProtectedRoute>
            }
          />
          <Route path="/profile-info" element={<ProfileInfo />} />
          <Route path="/change-password" element={<ChangePassword />} />
          <Route path="/payment-success" element={<PaymentSuccess />} />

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
      </BrowserRouter>
    </div>
  );
}

export default App;
