import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { FaArrowLeft, FaReceipt } from "react-icons/fa";
import { BaseUrl } from "../baseURL";

const OrderDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  const [order, setOrder] = useState(null);
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!id) return;

    fetch(`${BaseUrl}/backend.php`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        fetchOrderDetails: true,
        order_id: id,
      }),
    })
      .then((res) => res.json())
      .then((data) => {
        if (data.status === "success") {
          setOrder(data.order);
          setItems(data.items);
        }
      })
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) {
    return (
      <p className="text-center mt-5 fw-semibold">
        Loading order details...
      </p>
    );
  }

  if (!order) {
    return (
      <div className="text-center mt-5">
        <p className="fw-semibold">Order not found</p>
        <button
          className="btn btn-danger"
          onClick={() => navigate(-1)}
        >
          Go Back
        </button>
      </div>
    );
  }

  return (
    <div
      className="min-vh-100"
      style={{ background: "linear-gradient(#fcaeb4, #faf4f1)" }}
    >
      {/* HEADER */}
      <div
        className="d-flex align-items-center p-3 shadow-sm"
        style={{
          background: "#87004f",
          color: "#fff",
          borderBottomLeftRadius: 24,
          borderBottomRightRadius: 24,
        }}
      >
        <button
          className="btn btn-light rounded-circle me-3"
          style={{ width: 36, height: 36 }}
          onClick={() => navigate(-1)}
        >
          <FaArrowLeft />
        </button>
        <h6 className="m-0 fw-bold">Order Details</h6>
      </div>

      {/* CONTENT */}
      <div className="container mt-3 pb-5">
        {/* ORDER INFO */}
        <div
          className="p-3 mb-3"
          style={{
            background: "#fff",
            borderRadius: 16,
            boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
          }}
        >
          <div className="d-flex justify-content-between">
            <span className="fw-bold text-muted">Order No</span>
            <span className="fw-bold">{order.order_no}</span>
          </div>

          <div className="d-flex justify-content-between mt-1">
            <span className="text-muted">Status</span>
            <span
              className="badge text-capitalize"
              style={{
                background:
                  order.status === "paid"
                    ? "#28a745"
                    : order.status === "reserved"
                    ? "#ffc107"
                    : "#6c757d",
                color: "#fff",
              }}
            >
              {order.status}
            </span>
          </div>

          <div className="d-flex justify-content-between mt-1">
            <span className="text-muted">Payment</span>
            <span className="fw-semibold">
              {order.paymode === "online" ? "Online" : "Cash on Delivery"}
            </span>
          </div>

          <div className="d-flex justify-content-between mt-1">
            <span className="text-muted">Total Items</span>
            <span className="fw-semibold">{order.total_items}</span>
          </div>

          <div className="d-flex justify-content-between mt-2 fs-5 fw-bold">
            <span>Total Amount</span>
            <span>₹{order.total_amount}</span>
          </div>
        </div>

        {/* ITEMS LIST */}
        <div
          className="p-3 mb-3"
          style={{
            background: "#fff",
            borderRadius: 16,
            boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
          }}
        >
          <h6 className="fw-bold mb-2">
            <FaReceipt className="me-2" />
            Items
          </h6>

          {items.map((item, index) => (
            <div
              key={index}
              className="d-flex justify-content-between border-bottom py-2"
            >
              <div>
                <div className="fw-semibold">{item.product_name}</div>
                <small className="text-muted">
                  Qty: {item.qty} × ₹{item.product_price}
                </small>
              </div>
              <div className="fw-semibold">
                ₹{item.qty * item.product_price}
              </div>
            </div>
          ))}
        </div>

        {/* DELIVERY INFO */}
        <div
          className="p-3"
          style={{
            background: "#fff",
            borderRadius: 16,
            boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
          }}
        >
          <h6 className="fw-bold mb-2">Delivery Address</h6>
          <p className="mb-1 fw-semibold">{order.customer_name}</p>
          <p className="mb-1 text-muted">{order.customer_mobile}</p>
          <p className="mb-0 text-muted">{order.customer_address}</p>
        </div>
      </div>
    </div>
  );
};

export default OrderDetails;
