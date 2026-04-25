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
    // console.log(id + "this is is ");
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
          setOrder(data.orders[0]);
          setItems(data.orders[0].items);
          console.log(data.orders.items);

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

  const normalizeStatus = (status) => {
    return status?.toLowerCase().trim();
  };
  const getStatusLabel = (status) => {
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
  const getStatusStyle = (status) => {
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
  };

  const getDispatchTypeLabel = (type) => {
  switch (type) {
    case "1": return "Delivery Person";
    case "2": return "Self Pickup";
    case "3": return "Porter";
    case "4": return "Transport / Bus";
    default: return "N/A";
  }
};

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#eef1f5",
        paddingBottom: 90,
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


      {/* CONTENT */}
      <div className="container mt-3 pb-5">

        {/* ORDER INFO */}
        <div
          className="p-3 mb-3"
          style={{
            background: "#fff",
            borderRadius: 16,
            boxShadow: "0 6px 16px rgba(0,0,0,0.08)",
          }}
        >
          {/* Heading */}
          <div className="mb-2">
            <h6
              style={{
                margin: 0,
                fontWeight: 600,
                color: "#555",
                letterSpacing: "0.5px",
              }}
            >
              Order Details
            </h6>
          </div>

          {/* Divider */}
          <div
            style={{
              height: "1px",
              background: "#eee",
              marginBottom: "10px",
            }}
          ></div>

          {/* Order Number */}
          <div className="d-flex justify-content-between align-items-center">
            <span className="text-muted">Order No</span>
            <span
              style={{
                fontWeight: 700,
                color: "#000",
                fontSize: "15px",
              }}
            >
              #{order.order_no}
            </span>
          </div>
        </div>

        {/* ITEMS LIST */}



<div>
  {Object.values(
    items.reduce((acc, item) => {
      if (!acc[item.v_id]) acc[item.v_id] = [];
      acc[item.v_id].push(item);
      return acc;
    }, {})
  ).map((group, i, arr) => {

    const shipment = group[0];
    const dispatchType = shipment?.dispatch_info;

    const shipmentTotal = group.reduce(
      (sum, item) => sum + item.qty * item.product_price,
      0
    );

    // ✅ normalize status (important)
    const status = shipment?.status?.toLowerCase() || "n/a";

    return (
      <div
        key={i}
        className="mb-3"
        style={{
          background: "#fff",
          borderRadius: 16,
          boxShadow: "0 6px 16px rgba(0,0,0,0.08)",
          overflow: "hidden",
        }}
      >

        {/* Header */}
        <div
          style={{
            padding: "12px 16px",
            borderBottom: "1px solid #eee",
            display: "grid",
            gridTemplateColumns: "1fr auto 1fr",
            alignItems: "center",
            background: "#d7d1d1",
          }}
        >
          <div style={{ fontWeight: 600 }}>
            Shipment {i + 1} / {arr.length}
          </div>

          <div style={{ textAlign: "center" }}>
            <span
              style={{
                padding: "4px 10px",
                borderRadius: "20px",
                fontSize: "12px",
                fontWeight: 600,
                ...getStatusStyle(status),
              }}
            >
              {getStatusLabel(status)}
            </span>
          </div>

          <div style={{ textAlign: "right", fontWeight: 700 }}>
            ₹{shipmentTotal}
          </div>
        </div>

        {/* 🔥 Shipment Info (hide if Pending) */}
        {status !== "pending" && (
          <div style={{ padding: "10px 16px", background: "#fcfcfc" }}>

            {/* Dispatch Type */}
            {dispatchType && (
              <div style={{ fontSize: 13, marginBottom: 4 }}>
                🚚 <strong>{getDispatchTypeLabel(dispatchType)}</strong>
              </div>
            )}

            {/* Dispatch Date */}
            {shipment.dispatch_date && (
              <div style={{ fontSize: 13 }}>
                📦 {shipment.dispatch_date}
              </div>
            )}

            {/* Type-based info */}
            {dispatchType === "1" && shipment.delivery_person && (
              <div style={{ fontSize: 13 }}>
                👤 {shipment.delivery_person}
              </div>
            )}

            {dispatchType === "2" && shipment.pickupperson && (
              <div style={{ fontSize: 13 }}>
                🧍 {shipment.pickupperson} ({shipment.pickuppersonnum})
              </div>
            )}

            {dispatchType === "3" && (
              <div style={{ fontSize: 13 }}>
                🚛 {shipment.porternum} | 🚗 {shipment.portervehi}
              </div>
            )}

            {dispatchType === "4" && (
              <>
                <div style={{ fontSize: 13 }}>
                  🏢 {shipment.agentname}
                </div>
                {shipment.lrcopy && (
                  <div style={{ fontSize: 13 }}>
                    📄 <a href={shipment.lrcopy} target="_blank" rel="noreferrer">
                      LR Copy
                    </a>
                  </div>
                )}
              </>
            )}

            {/* ✅ Delivery Info ONLY when Delivered */}
            {status === "delivered" && shipment.delivery_info && (
              <>
                <div style={{ fontSize: 13, marginTop: 6 }}>
                  <strong>Delivery Info</strong>
                </div>
                <div style={{ fontSize: 13 }}>
                  ✅ {shipment.delivery_info}
                </div>
              </>
            )}

            {status === "delivered" && shipment.delivery_date && (
              <div style={{ fontSize: 13 }}>
                📅 {shipment.delivery_date}
              </div>
            )}

          </div>
        )}

        {/* Items */}
        {group.map((item, index) => (
          <div
            key={index}
            style={{
              padding: "10px 16px",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              borderBottom:
                index !== group.length - 1 ? "1px solid #f1f1f1" : "none",
            }}
          >
            <div>
              <div
                style={{
                  fontWeight: 600,
                  fontSize: "14px",
                  color: "#333",
                }}
              >
                {item.product_name}
              </div>

              <small className="text-muted">
                Qty: {item.qty} × ₹{item.product_price}
              </small>
            </div>

            <div
              style={{
                fontWeight: 700,
                fontSize: "15px",
                color: "#000",
              }}
            >
              ₹{item.qty * item.product_price}
            </div>
          </div>
        ))}
      </div>
    );
  })}
</div>

        <div
          className="p-3 mb-3"
          style={{
            background: "#fff",
            borderRadius: 16,
            boxShadow: "0 6px 16px rgba(0,0,0,0.08)",
          }}
        >
          {/* Header */}
          <h6 className="fw-bold mb-3">Payment Details</h6>

          {/* Delivery Charges */}
          <div className="d-flex justify-content-between mb-2">
            <span className="text-muted">Delivery Charges</span>
            <span className="fw-semibold">
              ₹{order.delivery_charges || 0}
            </span>
          </div>

          {/* Total Amount */}
          <div className="d-flex justify-content-between mb-2">
            <span className="text-muted">Items Total</span>
            <span className="fw-semibold">
              ₹{order.total_amount || 0}
            </span>
          </div>

          {/* Divider */}
          <div
            style={{
              height: "1px",
              background: "#eee",
              margin: "10px 0",
            }}
          ></div>

          {/* Grand Total */}
          <div className="d-flex justify-content-between">
            <span className="fw-bold">Grand Total</span>
            <span className="fw-bold fs-5">
              ₹{(Number(order.delivery_charges || 0) + Number(order.total_amount || 0))}
            </span>
          </div>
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
          <h6 className="fw-bold mb-2">Delivery Details</h6>
          <p className="mb-1 fw-semibold">{order.customer_name}</p>
          <p className="mb-1 text-muted">{order.customer_email}</p>
          <p className="mb-1 text-muted">{order.customer_mobile}</p>
          <p className="mb-0 text-muted">{order.customer_address}</p>
        </div>

      </div>
    </div>
  );
};

export default OrderDetails;
