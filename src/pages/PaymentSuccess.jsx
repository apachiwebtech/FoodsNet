import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaArrowLeft, FaCheckCircle } from "react-icons/fa";
import { Browser } from "@capacitor/browser";
import { BaseUrl } from "../baseURL";
import { useCart } from "../components/context/CartContext";
import Footer from "../components/Footer";

const PaymentSuccess = () => {
  const navigate = useNavigate();
  const { clearCart } = useCart();
  const [orderdetail, setorderdetail] = useState({});

  const openReceipt = async (order_no) => {
    const receiptUrl = `https://aryafoods.net/receipt_single_app.php?o=${order_no}`;
    await Browser.open({ url: receiptUrl, windowName: "_blank" });
  };

  const checkpayment = () => {
    let order_id = localStorage.getItem("orderid");

    if (!order_id) {
      navigate("/home");
      return;
    }

    fetch(`${BaseUrl}/backend.php`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ fetchorderdet: true, orderid: order_id }),
    })
      .then((res) => res.json())
      .then((data) => {
        setorderdetail(data);

        clearCart();
        localStorage.removeItem("orderid");
        localStorage.removeItem("datafromorder");
        localStorage.removeItem("cart_show_btn");
        localStorage.removeItem("cart_btn_small");
        localStorage.removeItem("cart_quantities");
      })
      .catch(() => {});
  };

  useEffect(() => {
    checkpayment();
  }, []);

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#eef1f5",
        display: "flex",
        flexDirection: "column",
        fontFamily: "Inter, sans-serif",
      }}
    >
      {/* HEADER */}
      <div
        className="w-100 d-flex align-items-center position-sticky top-0 px-3"
        style={{
          background: "linear-gradient(135deg, #c7edd4, #f0bfbf)",
          paddingTop: "calc(12px + env(safe-area-inset-top))",
          paddingBottom: 12,
          borderBottomLeftRadius: 20,
          borderBottomRightRadius: 20,
          zIndex: 1000,
        }}
      >
        <button
          onClick={() => navigate(-1)}
          style={{
            width: 38,
            height: 38,
            borderRadius: "50%",
            border: "none",
            background: "#fff",
            color: "#ff3b3b",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <FaArrowLeft />
        </button>

        <h5
          className="fw-bold mb-0 text-center w-100"
          style={{ marginLeft: "-38px" }}
        >
          Order Status
        </h5>
      </div>

      {/* CONTENT */}
      <div
        style={{
          flex: 1,
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          padding: "20px",
        }}
      >
        <div
          style={{
            width: "100%",
            maxWidth: "400px",
            background: "#fff",
            borderRadius: "16px",
            padding: "30px 20px",
            textAlign: "center",
            boxShadow: "0 6px 20px rgba(0,0,0,0.08)",
          }}
        >
          <FaCheckCircle size={70} color="#28a745" className="mb-3" />

          <h3 className="fw-bold mb-2">Order Successful!</h3>

          {orderdetail.order_no && (
            <p className="mb-1">
              <strong>Order No:</strong> {orderdetail.order_no}
            </p>
          )}

          {orderdetail.total_amount && (
            <p className="mb-2">
              <strong>Amount:</strong> ₹{orderdetail.total_amount}
            </p>
          )}

          <p className="text-muted mb-4">
            Your Order has been verified successfully.
          </p>

          {/* BUTTONS */}
          <div className="d-flex flex-column gap-2">
            <button
              className="btn btn-success w-100"
              onClick={() => navigate("/")}
            >
              Go to Homepage
            </button>

            <button
              className="btn btn-outline-success w-100"
              onClick={() => openReceipt(orderdetail.order_no)}
            >
              View Receipt
            </button>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default PaymentSuccess;