import React, { useEffect, useEffectEvent, useInsertionEffect, useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { FaCheckCircle } from "react-icons/fa";
import { Browser } from "@capacitor/browser";
import { BaseUrl } from "../baseURL";
import { useCart } from "../components/context/CartContext";

const PaymentSuccess = () => {
  const navigate = useNavigate();
  const { clearCart } = useCart();
  const location = useLocation();
  const [orderdetail, setorderdetail] = useState([])
  const openReceipt = async (order_no) => {
    const receiptUrl = `https://aryafoods.net/receipt_single_app.php?o=${order_no}`;
    await Browser.open({ url: receiptUrl, windowName: "_blank" });
  };

  const checkpayment = () => {
    let order_id = localStorage.getItem('orderid')
    if(!order_id){
      navigate('/home')
    }
    fetch(`${BaseUrl}/backend.php`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ fetchorderdet: true, orderid: order_id }),
    })
      .then((res) => res.json())
      .then((data) => {
        setorderdetail(data)
        clearCart()
        localStorage.removeItem('orderid')
        localStorage.removeItem('datafromorder')
        localStorage.removeItem('cart_show_btn')
        localStorage.removeItem('cart_btn_small')
        localStorage.removeItem('cart_quantities')
      })
      .finally(() => "");
  }

  useEffect(() => {
    checkpayment();
  }, [])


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

      {orderdetail.order_no && (
        <p>
          <strong>Order Number:</strong> {orderdetail.order_no}
        </p>
      )}

      {orderdetail.total_amount && (
        <p>
          <strong>Amount:</strong> ₹{orderdetail.total_amount}
        </p>
      )}

      <p className="mb-3">
        Thank you for your order. Your payment has been verified successfully.
      </p>
      <div>
        <button
          className="btn btn-success "
          style={{ marginRight: '12px' }}
          onClick={() => navigate("/")}
        >
          Go to Homepage
        </button>
        <button
          className="btn btn-success"
          onClick={() => openReceipt(orderdetail.order_no)}
        >
          View Receipt
        </button>
      </div>
    </div>
  );
};

export default PaymentSuccess;
