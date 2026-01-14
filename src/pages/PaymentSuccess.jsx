import React from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { FaCheckCircle } from "react-icons/fa";

const PaymentSuccess = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { order_no, amount } = location.state || {};

  return (
    <div
      className="d-flex flex-column justify-content-center align-items-center"
      style={{
        minHeight: "100vh",
        background: "#f8f9fa",
        textAlign: "center",
        padding: "20px"
      }}
    >
      <FaCheckCircle size={80} color="#28a745" className="mb-3" />
      <h2 className="mb-2">Payment Successful!</h2>

      {order_no && (
        <p>
          <strong>Order Number:</strong> {order_no}
        </p>
      )}

      {amount && (
        <p>
          <strong>Amount Paid:</strong> ₹{amount}
        </p>
      )}

      <p className="mb-3">
        Thank you for your order. Your payment has been verified successfully.
      </p>

      <button
        className="btn btn-success"
        onClick={() => navigate("/")}
      >
        Go to Homepage
      </button>
    </div>
  );
};

export default PaymentSuccess;
