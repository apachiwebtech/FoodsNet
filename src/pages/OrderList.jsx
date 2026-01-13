import React, { useEffect, useState } from "react";
import { FaArrowLeft, FaBox, FaCalendarAlt, FaUser, FaPhone, FaCoins, FaMoneyBillWave, FaSearch } from "react-icons/fa";
import { BaseUrl } from "../baseURL";
import Footer from "../components/Footer";

const OrderList = ({ onBack }) => {
  const [orders, setOrders] = useState([]);
  const [filteredOrders, setFilteredOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [searchText, setSearchText] = useState("");

  useEffect(() => {
    fetch(`${BaseUrl}/backend.php`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ fetchOrders: true }),
    })
      .then(res => res.json())
      .then(data => {
        if (data.status === "success") {
          setOrders(data.orders);
          setFilteredOrders(data.orders); // initially show all orders
        }
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setLoading(false);
      });
  }, []);

  // Handle search input
  const handleSearch = (e) => {
    const value = e.target.value.toLowerCase();
    setSearchText(value);
    const filtered = orders.filter(order =>
      order.customer_name.toLowerCase().includes(value) ||
      order.order_no.toLowerCase().includes(value) ||
      order.mobile.toLowerCase().includes(value)
    );
    setFilteredOrders(filtered);
  };

  if (loading) return <p className="text-center mt-5">Loading orders...</p>;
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
        background: "#faf4f1",
        fontFamily: "Inter, sans-serif",
        paddingBottom: 80,
      }}
    >
      {/* Header */}
      <div
  className="position-fixed text-center"
  style={{
    top: 0,
    left: 0,
    right: 0,
    background: "linear-gradient(135deg,#87004f,#b10065)",
    padding: "30px 0",
    color: "#fff",
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
    zIndex: 1000,
  }}
>
  <button
    className="position-absolute top-0 start-0 m-3"
    onClick={onBack ? onBack : () => window.history.back()}
    style={{
      width: 36,
      height: 36,
      borderRadius: "50%",
      border: "none",
      background: "#fff",
      color: "#87004f",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      cursor: "pointer",
      boxShadow: "0 3px 8px rgba(0,0,0,0.12)",
    }}
  >
    <FaArrowLeft />
  </button>

  <h4 className="fw-bold m-0">My Orders</h4>
</div>


      {/* Search Bar */}
     <div className="position-fixed container mt-3 mb-3" style={{paddingTop: 70}}>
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
    <FaSearch style={{ color: "#b10065", fontSize: 16, marginRight: 10 }} />
    <input
      type="text"
      placeholder="Search by Name, Order No, or Mobile"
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


      {/* Orders Feed */}
      <div className="container mt-2"  style={{paddingTop: 145}}>
        {filteredOrders.length === 0 ? (
          <p className="text-center fw-bold mt-4">No orders match your search</p>
        ) : (
          filteredOrders.map(order => (
            <div
              key={order.order_id}
              className="mb-3 shadow-sm"
              style={{
                borderRadius: 12,
                overflow: "hidden",
                background: "#fff",
                borderLeft: "4px solid #b10065",
                fontSize: 13,
              }}
            >
              {/* Header */}
              <div
                style={{
                  background: "#f8f4e6",
                  padding: "8px 12px",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                }}
              >
                <div className="d-flex align-items-center">
                  <FaBox style={{ color: "#87004f", marginRight: 6, fontSize: 14 }} />
                  <span className="fw-bold" style={{ fontSize: 14 }}>
                    Order #{order.order_no}
                  </span>
                </div>
                <span style={{ fontSize: 11, color: "#555" }}>{order.order_date}</span>
              </div>

              {/* Body */}
              <div className="p-2" style={{ lineHeight: 1.4 }}>
                <p className="mb-1">
                  <FaUser className="me-1" /> {order.customer_name}
                </p>
                <p className="mb-1">
                  <FaPhone className="me-1" /> {order.mobile}
                </p>
                <p className="mb-1">
                  <FaCoins className="me-1" /> ₹{order.total_amount} ({order.total_items} items)
                </p>
                <p className="mb-1">
                  <FaMoneyBillWave className="me-1" style={{ fontSize: 14, color: "#4caf50" }} />
                  <strong>Commission:</strong> ₹{order.total_commission}
                </p>
                <p className="mb-1">
                  <strong>Status:</strong>{" "}
                  <span
                    style={{
                      color:
                        order.status === "reserved"
                          ? "#4caf50"
                          : order.status === "pending"
                          ? "#ff9800"
                          : "#2196f3",
                      fontWeight: 600,
                    }}
                  >
                    {order.status === "reserved" ? "Placed" : order.status}
                  </span>
                </p>
                <button
                  className="mt-2"
                  style={{
                    background: "linear-gradient(135deg,#87004f,#b10065)",
                    color: "#fff",
                    border: "none",
                    borderRadius: 6,
                    padding: "6px 12px",
                    fontSize: 12,
                    cursor: "pointer",
                    width: "100%",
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

      {/* Modal for Receipt */}
      {selectedOrder && (
        <div
          className="modal show d-block"
          tabIndex="-1"
          style={{ backgroundColor: "rgba(0,0,0,0.5)" }}
        >
          <div className="modal-dialog modal-xl">
            <div className="modal-content" style={{ borderRadius: 15 }}>
              <div className="modal-header">
                <h5 className="modal-title">Order Receipt</h5>
                <button
                  type="button"
                  className="btn-close"
                  onClick={() => setSelectedOrder(null)}
                ></button>
              </div>
              <div className="modal-body m-0 p-0">
                <iframe
                  src={`https://aryafoods.net/receipt_single.php?o=${selectedOrder}`}
                  title="Order Receipt"
                  style={{ width: "100%", height: "600px", border: "none" }}
                ></iframe>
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
