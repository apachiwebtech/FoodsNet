import React, { useEffect, useState } from "react";
import {
  FaArrowLeft,
  FaBox,
  FaUser,
  FaPhone,
  FaMoneyBillWave,
  FaSearch,
  FaEye,
  FaTimes,
  FaDownload,
  FaTruck,
  FaCalendarCheck,
  FaUserTie,
} from "react-icons/fa";
import { BaseUrl, delivery_attachment } from "../baseURL";
import Footer from "../components/Footer";
import { Browser } from "@capacitor/browser";
import { useNavigate } from "react-router-dom";

const OrderList = ({ onBack }) => {
  const [orders, setOrders] = useState([]);
  const [filteredOrders, setFilteredOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [searchText, setSearchText] = useState("");
  const navigate = useNavigate();

  const openReceipt = async (order_no) => {
    const receiptUrl = `https://aryafoods.net/receipt_single_app.php?o=${order_no}`;
    await Browser.open({ url: receiptUrl, windowName: "_blank" });
  };


  /* ================= FETCH ORDERS ================= */
  useEffect(() => {
    fetch(`${BaseUrl}/backend.php`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        fetchOrders: true,
        userId: Number(localStorage.getItem("user_id")) // ✅ MUST be inside body
      })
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

  const normalizeStatus = (status) => {
    return status?.toLowerCase().trim();
  }; const getStatusStyle = (status) => {
    const s = normalizeStatus(status);

    switch (s) {
      case "placed":
      case "order placed":
        return { background: "#e2e3e5", color: "#383d41" };

      case "pending":
        return { background: "#fff3cd", color: "#856404" };

      case "confirmed":
        return { background: "#cce5ff", color: "#004085" };

      case "dispatch":
      case "dispatched":
      case "out for delivery":
        return { background: "#d1ecf1", color: "#0c5460" };

      case "partial dispatch":
        return { background: "#bee5eb", color: "#0c5460" };

      case "delivered":
      case "delivery":
        return { background: "#d4edda", color: "#155724" };

      case "partial delivery":
        return { background: "#c3e6cb", color: "#155724" };

      case "cancelled":
        return { background: "#f8d7da", color: "#721c24" };

      case "partial cancelled":
        return { background: "#f5c6cb", color: "#721c24" };

      default:
        return { background: "#e2e3e5", color: "#383d41" };
    }
  }; const getStatusLabel = (status) => {
    const s = normalizeStatus(status);

    switch (s) {
      case "placed":
      case "order placed":
        return "Order Placed";

      case "pending":
        return "Pending";

      case "confirmed":
        return "Confirmed";

      case "dispatch":
      case "dispatched":
      case "out for delivery":
        return "Shipped";

      case "partial dispatch":
        return "Partial Dispatch";

      case "delivered":
      case "delivery":
        return "Delivered";

      case "partial delivery":
        return "Partial Delivery";

      case "cancelled":
        return "Cancelled";

      case "partial cancelled":
        return "Partial Cancelled";

      default:
        return status;
    }
  };
  /* ================= SEARCH ================= */
  const handleSearch = (e) => {
    const value = e.target.value.toLowerCase();
    setSearchText(value);
    setFilteredOrders(
      orders.filter(
        (o) =>
          o.customer_name.toLowerCase().includes(value) ||
          o.order_no.toLowerCase().includes(value) ||
          o.mobile.toLowerCase().includes(value)
      )
    );
  };

  if (loading)
    return <p className="text-center mt-5 fw-semibold">Loading orders...</p>;

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#eef1f5",
        paddingBottom: 90,
        fontFamily: "Inter, sans-serif",
      }}
    >
      {/* ================= HEADER ================= */}
      <div
        className="w-100 d-flex align-items-center position-sticky top-0 px-3"
        style={{
          background: "linear-gradient(135deg, #c7edd4, #f0bfbf)",
          paddingTop: "calc(12px + env(safe-area-inset-top))",
          paddingBottom: 12,
          borderBottomLeftRadius: 24,
          borderBottomRightRadius: 24,
          zIndex: 1000,
          boxShadow: "0 4px 10px rgba(0,0,0,0.08)",
        }}
      >
        <button
          onClick={() => navigate(-1)}
          className="d-flex align-items-center justify-content-center"
          style={{
            width: 38,
            height: 38,
            borderRadius: "50%",
            border: "none",
            background: "#fff",
            color: "#ff3b3b",
            boxShadow: "0 2px 6px rgba(0,0,0,0.12)",
            cursor: "pointer",
            flexShrink: 0,
          }}
        >
          <FaArrowLeft />
        </button>

        <div className="mb-0 fw-semibold text-dark text-center text-truncate">
          <h4 className="fw-bold mb-0" style={{ padding: "0 50px" }}>
            My Orders
          </h4>
          {/* <small className="opacity-75">All your placed orders</small> */}
        </div>
      </div>


      {/* ================= SEARCH ================= */}
      <div
        className="position-fixed w-100"
        style={{ top: 78, zIndex: 999, padding: "0 16px" }} // add horizontal padding
      >
        <div
          style={{
            background: "#fff",
            borderRadius: 30,
            padding: "12px 18px",
            display: "flex",
            alignItems: "center",
            boxShadow: "0 8px 20px rgba(0,0,0,.12)",
            width: "100%", // full width
            maxWidth: 1100,
            margin: "0 auto",
          }}
        >
          <FaSearch className="text-danger me-2" />
          <input
            value={searchText}
            onChange={handleSearch}
            placeholder="Search by customer, order no, mobile"
            style={{
              border: "none",
              outline: "none",
              width: "100%",
              fontSize: 14,
            }}
          />
        </div>
      </div>


      {/* ================= LIST ================= */}
      <div
        className="container"
        style={{
          paddingTop: 85,
          maxWidth: 1100, // 👈 PERFECT FOR TAB VIEW
        }}
      >
        <div className="row g-4">
          {filteredOrders.map((order) => {
            const hasDeliveryDetails =
              (order.dispatch_status && order.dispatch_status !== "Pending") ||
              order.dispatch_date ||
              order.delivery_date ||
              order.delivery_person_name ||
              order.delivery_info ||
              order.delivery_attachment;

            return (
              <div key={order.order_id} className="col-12 col-md-6">
                {/* CARD */}
                <div
                  style={{
                    background: "#fff",
                    borderRadius: 20,
                    boxShadow: "0 10px 25px rgba(0,0,0,.1)",
                    height: "100%",
                    display: "flex",
                    flexDirection: "column",
                  }}
                >
                  {/* CARD HEADER */}
                  <div
                    style={{
                      padding: 16,
                      background: "#dddcdc",
                      borderTopLeftRadius: 20,
                      borderTopRightRadius: 20,
                      display: "flex",
                      justifyContent: "space-between",
                    }}
                  >
                    <span className="fw-bold">
                      <FaBox className="me-2 text-danger" />
                      #{order.order_no}
                    </span>
                    <small className="text-muted">{order.order_date}</small>
                  </div>

                  {/* BODY */}
                  <div className="p-4 flex-grow-1">
                    {/* CUSTOMER + AMOUNT */}
                    <div className="row mb-3">
                      <div className="col-7">
                        <p className="mb-1 fw-semibold">
                          <FaUser className="me-2 text-danger" />
                          {order.customer_name}
                        </p>
                        <p className="mb-0 text-muted">
                          <FaPhone className="me-2" />
                          {order.mobile}
                        </p>
                      </div>
                      <div className="col-5 text-end">
                        <h6 className="fw-bold mb-0">₹{order.total_amount}</h6>
                        <small className="text-muted">
                          {order.total_items} items
                        </small>
                      </div>
                    </div>

                    {/* COMMISSION + STATUS */}
                    <div className="d-flex justify-content-between mb-3">
                      <div>
                        <small className="text-muted">Commission</small>
                        <p className="fw-bold text-success mb-0">
                          <FaMoneyBillWave className="me-1" />
                          ₹{order.total_commission}
                        </p>
                      </div>
                      {/* <span
                        className="badge px-3 py-2"
                        style={{
                          background:
                            order.status === "Order Placed"
                              ? "#d4edda"
                              : order.status === "pending"
                                ? "#fff3cd"
                                : "#cce5ff",
                          color:
                            order.status === "Order Placed"
                              ? "#155724"
                              : order.status === "pending"
                                ? "#856404"
                                : "#004085",
                          alignSelf: "center",
                        }}
                      >
                        {order.status === "Order Placed" ? "Placed" : order.status}
                      </span> */}
                      <span
                        className="badge px-3 py-2"
                        style={{
                          ...getStatusStyle(order.status),
                          alignSelf: "center",
                        }}
                      >
                        {getStatusLabel(order.status)}
                      </span>
                    </div>
                  </div>

                  {/* FOOTER BUTTON */}
                  <div className="p-3 d-flex ">
                    <button
                      className="col-md-6 m-1 "
                      onClick={() => openReceipt(order.order_no)}
                      style={{
                        width: "100%",
                        background: "linear-gradient(135deg,#ff3b3b,#ff6b6b)",
                        color: "#fff",
                        border: "none",
                        borderRadius: 14,
                        padding: 12,
                        fontWeight: 600,
                      }}
                    >
                      <FaEye className="me-2" />
                      View Receipt
                    </button>
                    <button
                      className="col-md-6 m-1"
                      onClick={() => navigate('/orderdetails/' + order.order_id)}
                      style={{
                        width: "100%",
                        background: "linear-gradient(135deg,#ff3b3b,#ff6b6b)",
                        color: "#fff",
                        border: "none",
                        borderRadius: 14,
                        padding: 12,
                        fontWeight: 600,
                      }}
                    >
                      <FaEye className="me-2" />
                      View Order
                    </button>

                  </div>
                </div>
              </div>
            );
          })}
        </div>

      </div>


      <Footer />
    </div>
  );
};

export default OrderList;
