import React, { useEffect, useState } from "react";
import {
  FaArrowLeft,
  FaBox,
  FaUser,
  FaPhone,
  FaCoins,
  FaMoneyBillWave,
  FaSearch,
} from "react-icons/fa";
import { BaseUrl } from "../baseURL";
import Footer from "../components/Footer";

const OrderList = ({ onBack }) => {
  const [orders, setOrders] = useState([]);
  const [filteredOrders, setFilteredOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [searchText, setSearchText] = useState("");

  /* ================= FETCH ORDERS ================= */
  useEffect(() => {
    fetch(`${BaseUrl}/backend.php`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ fetchOrders: true }),
    })
      .then((res) => res.json())
      .then((data) => {
        if (data.status === "success") {
          setOrders(data.orders);
          setFilteredOrders(data.orders);
        }
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  /* ================= SEARCH ================= */
  const handleSearch = (e) => {
    const value = e.target.value.toLowerCase();
    setSearchText(value);

    const filtered = orders.filter(
      (o) =>
        o.customer_name.toLowerCase().includes(value) ||
        o.order_no.toLowerCase().includes(value) ||
        o.mobile.toLowerCase().includes(value)
    );
    setFilteredOrders(filtered);
  };

  if (loading)
    return <p className="text-center mt-5">Loading orders...</p>;

  if (orders.length === 0)
    return (
      <div className="text-center mt-5">
        <p className="fw-bold">No orders found</p>
      </div>
    );

  return (
    <div
      className="min-vh-100"
      style={{
        background: "#f8f9fa",
        paddingBottom: 80,
        fontFamily: "Inter, sans-serif",
      }}
    >
      {/* ================= HEADER ================= */}
      <div
        className="position-fixed text-center"
        style={{
          top: 0,
          left: 0,
          right: 0,
          background: "linear-gradient(135deg, #c7edd4, #f0bfbf)",
          padding: "28px 0",
          color: "#222",
          borderBottomLeftRadius: 22,
          borderBottomRightRadius: 22,
          zIndex: 1000,
          boxShadow: "0 4px 10px rgba(0,0,0,0.08)",
        }}
      >
        <button
          onClick={onBack ? onBack : () => window.history.back()}
          style={{
            position: "absolute",
            top: 18,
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

        <h4 className="fw-bold m-0">My Orders</h4>
      </div>

      {/* ================= SEARCH ================= */}
      <div className="position-fixed container" style={{ paddingTop: 90 }}>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            background: "#fff",
            borderRadius: 25,
            padding: "10px 15px",
            boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
          }}
        >
          <FaSearch style={{ color: "#ff3b3b", marginRight: 10 }} />
          <input
            type="text"
            placeholder="Search by Name, Order No or Mobile"
            value={searchText}
            onChange={handleSearch}
            style={{
              border: "none",
              outline: "none",
              flex: 1,
              fontSize: 14,
              background: "transparent",
            }}
          />
        </div>
      </div>

      {/* ================= ORDER LIST ================= */}
      <div className="container" style={{ paddingTop: 155 }}>
        {filteredOrders.length === 0 ? (
          <p className="text-center fw-bold mt-4">
            No orders match your search
          </p>
        ) : (
          filteredOrders.map((order) => (
            <div
              key={order.order_id}
              className="mb-3 shadow-sm"
              style={{
                borderRadius: 14,
                overflow: "hidden",
                background: "#fff",
                borderLeft: "4px solid #ff3b3b",
                fontSize: 13,
              }}
            >
              {/* Header */}
              <div
                style={{
                  background: "#fff5f5",
                  padding: "8px 12px",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                }}
              >
                <div className="d-flex align-items-center">
                  <FaBox
                    style={{
                      color: "#ff3b3b",
                      marginRight: 6,
                      fontSize: 14,
                    }}
                  />
                  <span className="fw-bold">Order #{order.order_no}</span>
                </div>
                <span style={{ fontSize: 11, color: "#666" }}>
                  {order.order_date}
                </span>
              </div>

              {/* Body */}
              <div className="p-2">
                <p className="mb-1">
                  <FaUser className="me-1" /> {order.customer_name}
                </p>
                <p className="mb-1">
                  <FaPhone className="me-1" /> {order.mobile}
                </p>
                <p className="mb-1">
                  <FaCoins className="me-1" /> ₹{order.total_amount} (
                  {order.total_items} items)
                </p>
                <p className="mb-1">
                  <FaMoneyBillWave
                    className="me-1"
                    style={{ color: "#28a745" }}
                  />
                  <strong> Commission:</strong> ₹
                  {order.total_commission}
                </p>
                <p className="mb-1">
                  <strong>Status:</strong>{" "}
                  <span
                    style={{
                      fontWeight: 600,
                      color:
                        order.status === "reserved"
                          ? "#28a745"
                          : order.status === "pending"
                          ? "#ff9800"
                          : "#0d6efd",
                    }}
                  >
                    {order.status === "reserved"
                      ? "Placed"
                      : order.status}
                  </span>
                </p>

                <button
                  style={{
                    background: "#ff3b3b",
                    color: "#fff",
                    border: "none",
                    borderRadius: 8,
                    padding: "8px",
                    fontSize: 12,
                    width: "100%",
                    marginTop: 8,
                    boxShadow:
                      "0 4px 10px rgba(255,59,59,0.35)",
                    cursor: "pointer",
                  }}
                  onClick={() => setSelectedOrder(order.order_no)}
                >
                  View Receipt
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      {/* ================= RECEIPT MODAL ================= */}
      {selectedOrder && (
        <div
          className="modal show d-block"
          style={{ backgroundColor: "rgba(0,0,0,0.5)" }}
        >
          <div className="modal-dialog modal-xl">
            <div className="modal-content" style={{ borderRadius: 16 }}>
              <div className="modal-header">
                <h5 className="modal-title">Order Receipt</h5>
                <button
                  className="btn-close"
                  onClick={() => setSelectedOrder(null)}
                ></button>
              </div>
              <div className="modal-body p-0">
                <iframe
                  src={`https://aryafoods.net/receipt_single.php?o=${selectedOrder}`}
                  title="Receipt"
                  style={{
                    width: "100%",
                    height: "600px",
                    border: "none",
                  }}
                />
              </div>
            </div>
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
};

export default OrderList;
