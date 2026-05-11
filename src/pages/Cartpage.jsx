import React, { useEffect, useState } from "react";
import { useCart } from "../components/context/CartContext";
import { BaseUrl, ImgUrl } from "../baseURL";
import { useNavigate } from "react-router-dom";
import { FaArrowLeft, FaTrashAlt } from "react-icons/fa";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import { Browser } from "@capacitor/browser";
import { Capacitor } from "@capacitor/core";
// import RazorpayCheckout from 'react-native-razorpay';

const CartPage = () => {
  const navigate = useNavigate();
  const { quantities, increaseQty, decreaseQty, removeFromCart, clearCart } =
    useCart();
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [clients, setClients] = useState([]);
  const [clientSearch, setClientSearch] = useState("");
  const [showClientList, setShowClientList] = useState(false);
  const [setsetpaymet, setsetsetpaymet] = useState(false);

  const agent_id = localStorage.getItem("user_id");

  const [customer, setCustomer] = useState({
    name: "",
    email: "",
    mobile: "",
    address: "",
    paymode: "",
  });

  /* ================= PAYMENT MODE HANDLER ================= */
  const handlePayMode = (mode) => {
    setCustomer({ ...customer, paymode: mode });
    // if (mode === 0) toast.info("You selected COD");
    // if (mode === 1) toast.info("You selected Online Payment");
  };

  /* ================= LOAD RAZORPAY ================= */
  const loadRazorpayScript = () =>
    new Promise((resolve) => {
      if (window.Razorpay) return resolve(true);
      const script = document.createElement("script");
      script.src = "https://checkout.razorpay.com/v1/checkout.js";
      script.onload = () => resolve(true);
      script.onerror = () => resolve(false);
      document.body.appendChild(script);
    });

  /* ================= CART ITEMS ================= */
  useEffect(() => {
    //clean on load only
    if (!setsetpaymet) {
      localStorage.removeItem("orderid");
      localStorage.removeItem("datafromorder");
    }

    if (Object.keys(quantities).length === 0) {
      setItems([]);
      setLoading(false);
      return;
    }

    fetch(`${BaseUrl}/backend.php`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ fetchCartProducts: true, cart: quantities }),
    })
      .then((res) => res.json())
      .then((data) => data.status === "success" && setItems(data.items))
      .finally(() => setLoading(false));
  }, [quantities]);

  /* ================= CLIENT LIST ================= */
  useEffect(() => {
    fetch(`${BaseUrl}/backend.php`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ fetchClients: true, agent_id }),
    })
      .then((res) => res.json())
      .then((data) => data.status === "success" && setClients(data.clients));
  }, []);

  /* ================= CLIENT DETAILS ================= */
  const onClientChange = (name) => {
    if (!name) {
      setCustomer({
        name: "",
        email: "",
        mobile: "",
        address: "",
        paymode: "",
      });
      return;
    }
    setCustomer((p) => ({ ...p, name }));

    fetch(`${BaseUrl}/backend.php`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        fetchClientDetails: true,
        client_name: name,
        agent_id,
      }),
    })
      .then((res) => res.json())
      .then((data) => {
        if (data.data) {
          setCustomer((p) => ({
            ...p,
            email: data.data.client_email,
            mobile: data.data.client_mobile,
            address: data.data.client_address,
          }));
        }
      });
  };

  // const grandTotal = items.reduce(
  //   (sum, p) => sum + p.price * quantities[p.product_id],
  //   0
  // );

  const totals = items.reduce(
    (acc, p) => {
      const qty = quantities[p.product_id];
      const rowTotal = p.price * qty;

      let commission = 0;

      if (p.commission_type == 2) {
        commission = (rowTotal * p.commission) / 100;
      } else if (p.commission_type == 1) {
        commission = p.commission;
      }

      acc.grand += rowTotal;
      acc.commission += commission;

      return acc;
    },
    { grand: 0, commission: 0 },
  );

  const grandTotal = totals.grand;
  const commissionTotal = totals.commission;
  const payableTotal = grandTotal - commissionTotal;

  const placeOrder = async () => {
    // 1️⃣ Validate customer info
    if (!customer.name || !customer.address || customer.paymode === "") {
      toast.error("Please fill delivery details");
      return;
    }
    if (!customer.mobile || customer.mobile.length !== 10) {
      toast.error("Please enter a valid 10-digit mobile number");
      return;
    }

    try {
      let data = null;

      const orderid = localStorage.getItem("orderid");

      if (!orderid) {
        const res = await fetch(`${BaseUrl}/backend.php`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            placeOrder: true,
            customer,
            agent_id,
            cart: quantities,
            // total: grandTotal,
            total: payableTotal,
            userId: localStorage.getItem("user_id"),
          }),
        });

        data = await res.json();

        if (data.status !== "success") {
          toast.error(data.message || "Order failed");
          return;
        }

        if (Number(customer.paymode) === 0) {
          localStorage.setItem("paytype", customer.paymode);
        } else {
          localStorage.setItem("paytype", customer.paymode);
        }
        localStorage.setItem("orderid", data.order_id);
        localStorage.setItem("datafromorder", JSON.stringify(data));
        setsetsetpaymet(true);
      } else {
        data = JSON.parse(localStorage.getItem("datafromorder"));
      }

      // 3️⃣ COD payment
      if (Number(customer.paymode) === 0) {
        toast.success("Order placed successfully (COD)");
        clearCart();
        setTimeout(
          () =>
            navigate("/paymentsuccess", {
              state: { order_no: data.order_no, amount: grandTotal },
            }),
          1500,
        );
        return;
      }

      // 4️⃣ Razorpay payment
      const loaded = await loadRazorpayScript();
      if (!loaded) {
        toast.error("Razorpay failed to load");
        return;
      }

      // 5️⃣ Mobile (Capacitor) → open hosted Razorpay checkout page
      // if (Capacitor.isNativePlatform()) {
      const params = new URLSearchParams({
        key: data.razorpayKey,
        // amount: (grandTotal * 100).toString(),
        amount: (payableTotal * 100).toString(),
        name: customer.name,
        email: customer.email,
        contact: customer.mobile,
        order_id: data.razorpayOrderId,
        local_order_id: data.order_id,
        order_no: data.order_no,
        backend: `${BaseUrl}/backend.php`,
      });

      // Replace with your server path to razorpay_checkout.php
      const checkoutUrl = `${BaseUrl}/razorpay_checkout.php?${params.toString()}`;
      await Browser.open({ url: checkoutUrl });

      const listener = Browser.addListener(
        "browserPageLoaded",
        async (info) => {
          const url = info.url;

          if (url.startsWith("capacitor://")) {
            alert("if");
            await Browser.close(); // Auto-close the in-app browser

            if (url === "capacitor://payment-success") alert("Payment Success");
            else if (url === "capacitor://payment-fail")
              alert("Payment Failed");
            else if (url === "capacitor://payment-cancel")
              alert("Payment Cancelled");

            listener.remove();
          }
        },
      );
      return;
    } catch (error) {
      console.error(error);
      toast.error("Something went wrong");
    }
  };

  if (loading) return <p className="text-center mt-5">Loading cart...</p>;

  return (
    <div style={{ background: "#f8f9fa", minHeight: "100vh" }}>
      <ToastContainer
        position="top-center"
        autoClose={3000}
        hideProgressBar={false}
        newestOnTop
        closeOnClick
        draggable
        pauseOnHover
        theme="colored"
      />

      {/* ================= HEADER ================= */}
      <div
        className="position-fixed text-center"
        style={{
          top: 0,
          left: 0,
          right: 0,
          background: "linear-gradient(135deg, #c7edd4, #f0bfbf)",
          paddingTop: "calc(12px + env(safe-area-inset-top))", // ✅ safe area
          paddingBottom: 18,
          borderBottomLeftRadius: 22,
          borderBottomRightRadius: 22,
          zIndex: 1000,
          boxShadow: "0 2px 6px rgba(0,0,0,0.1)", // optional shadow
        }}
      >
        {/* Back Button */}
        <button
          onClick={() => navigate(-1)}
          style={{
            position: "absolute",
            left: 16,
            top: "50%",
            transform: "translateY(-50%)",
            width: 36,
            height: 36,
            borderRadius: "50%",
            background: "#fff",
            color: "#ff3b3b",
            border: "none",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            zIndex: 1010,
          }}
        >
          <FaArrowLeft />
        </button>

        {/* Title */}
        <h4
          className="m-0 fw-bold"
          style={{
            padding: "0 70px", // make space for back button
            whiteSpace: "nowrap",
            overflow: "hidden",
            textOverflow: "ellipsis",
            fontSize: 16,
          }}
        >
          Shopping Cart
        </h4>
      </div>

      <div className="container" style={{ paddingTop: 95, paddingBottom: 80 }}>
        {items.length ? (
          <>
            {/* ================= CART ITEMS ================= */}
            {items.map((p) => (
              <div
                key={p.product_id}
                className="mb-3"
                style={{
                  background: "#fff",
                  borderRadius: 14,
                  padding: 10,
                  boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
                  display: "flex",
                  gap: 10,
                }}
              >
                <img
                  src={`${ImgUrl}${p.upload_image}`}
                  alt={p.title}
                  style={{
                    width: 80,
                    height: 80,
                    objectFit: "contain",
                    background: "#fff5f5",
                    borderRadius: 12,
                    padding: 6,
                  }}
                />

                <div style={{ flex: 1 }}>
                  <h6 className="mb-1">{p.title}</h6>
                  <small>₹{p.price}</small>

                  <div className="d-flex align-items-center gap-2 mt-1">
                    <button
                      className="btn btn-sm btn-outline-danger"
                      onClick={() => {
                        decreaseQty(p.product_id);
                      }}
                    >
                      −
                    </button>
                    <strong>{quantities[p.product_id]}</strong>
                    <button
                      className="btn btn-sm btn-outline-danger"
                      onClick={() => {
                        increaseQty(p.product_id);
                      }}
                    >
                      +
                    </button>
                  </div>
                </div>

                <div className="text-end">
                  <strong>₹{p.price * quantities[p.product_id]}</strong>
                  <br />
                  <button
                    className="btn btn-sm btn-outline-danger mt-3"
                    onClick={() => {
                      removeFromCart(p.product_id);
                      toast.info("Item removed from cart");
                    }}
                  >
                    <FaTrashAlt />
                  </button>
                </div>
              </div>
            ))}

            {/* ================= TOTAL ================= */}
            <div
              style={{
                background: "#fff5f5",
                padding: 12,
                borderRadius: 12,
                fontWeight: 600,
                display: "flex",
                justifyContent: "space-between",
                marginBottom: 12,
              }}
            >
              <div className="d-flex justify-content-between">
                <span>Total</span>
                <span>₹{grandTotal}</span>
              </div>

              <div className="d-flex justify-content-between">
                <span>Commission</span>
                <span>₹{commissionTotal.toFixed(2)}</span>
              </div>

              <div className="d-flex justify-content-between">
                <span>Payable</span>
                <span>₹{payableTotal.toFixed(2)}</span>
              </div>
            </div>

            {/* ================= CHECKOUT DETAILS ================= */}
            <div
              style={{
                background: "#fff",
                borderRadius: 16,
                padding: 14,
                boxShadow: "0 6px 16px rgba(0,0,0,0.08)",
              }}
            >
              {/* Existing Customer */}
              <label className="fw-semibold mb-1 small text-muted">
                Select Existing Customer
              </label>
              <input
                className="form-control mb-2"
                placeholder="Type customer name or mobile"
                value={clientSearch}
                onChange={(e) => {
                  setClientSearch(e.target.value);
                  setShowClientList(true);
                }}
                onFocus={() => setShowClientList(true)}
              />

              {showClientList && clientSearch && (
                <div
                  style={{
                    maxHeight: 220,
                    overflowY: "auto",
                    background: "#fff",
                    borderRadius: 10,
                    boxShadow: "0 6px 18px rgba(0,0,0,0.15)",
                    border: "1px solid #eee",
                  }}
                >
                  {clients
                    .filter((c) => {
                      const name =
                        typeof c === "string" ? c : c.client_name || "";
                      const mobile =
                        typeof c === "string" ? "" : c.client_mobile || "";

                      return (
                        name
                          .toLowerCase()
                          .includes(clientSearch.toLowerCase()) ||
                        mobile.includes(clientSearch)
                      );
                    })
                    .slice(0, 10)
                    .map((c, i) => {
                      const name = typeof c === "string" ? c : c.client_name;
                      const mobile =
                        typeof c === "string" ? "" : c.client_mobile;

                      return (
                        <div
                          key={i}
                          onClick={() => {
                            setClientSearch(
                              mobile ? `${name} (${mobile})` : name,
                            );
                            setShowClientList(false);
                            onClientChange(name);
                          }}
                          style={{
                            padding: "10px 14px",
                            cursor: "pointer",
                            borderBottom: "1px solid #f1f1f1",
                          }}
                        >
                          <div style={{ fontWeight: 600 }}>{name}</div>
                          {mobile && (
                            <div style={{ fontSize: 12, color: "#666" }}>
                              📞 {mobile}
                            </div>
                          )}
                        </div>
                      );
                    })}

                  {clients.filter(
                    (c) =>
                      c.client_name
                        .toLowerCase()
                        .includes(clientSearch.toLowerCase()) ||
                      c.client_mobile.includes(clientSearch),
                  ).length === 0 && (
                    <div style={{ padding: 12, color: "#999" }}>
                      No customer found
                    </div>
                  )}
                </div>
              )}

              {/* Section Title */}
              <div className="mb-2 mt-4">
                <h6
                  style={{
                    color: "#ff3b3b",
                    fontWeight: 600,
                    marginBottom: 4,
                  }}
                >
                  Delivery Details
                </h6>
                <div
                  style={{
                    height: 2,
                    width: 40,
                    background: "#ff3b3b",
                    borderRadius: 10,
                  }}
                />
              </div>

              {/* Customer Name */}
              <label className="fw-semibold mb-1">Customer Name</label>
              <input
                className="form-control mb-2"
                placeholder="Enter customer name"
                value={customer.name}
                onChange={(e) =>
                  setCustomer({ ...customer, name: e.target.value })
                }
              />

              {/* Mobile */}
              <label className="fw-semibold mb-1">Mobile Number</label>
              <input
                type="number"
                className="form-control mb-2"
                placeholder="Enter 10 digit mobile number"
                value={customer.mobile}
                onChange={(e) => {
                  const value = e.target.value;
                  if (value.length <= 10) {
                    setCustomer({ ...customer, mobile: value });
                  }
                }}
              />

              {/* Email */}
              <label className="fw-semibold mb-1">Email</label>
              <input
                type="email"
                className="form-control mb-2"
                placeholder="Enter email"
                value={customer.email}
                onChange={(e) =>
                  setCustomer({ ...customer, email: e.target.value })
                }
              />

              {/* Address */}
              <label className="fw-semibold mb-1">
                Delivery Address{" "}
                <span className="small" style={{ fontSize: "10px" }}>
                  (Please mention state city and pincode)
                </span>
              </label>
              <textarea
                className="form-control mb-3"
                placeholder="Please mention state city and pincode"
                rows={2}
                value={customer.address}
                onChange={(e) =>
                  setCustomer({ ...customer, address: e.target.value })
                }
              />
              {setsetpaymet ? (
                <>
                  {/* Payment Method */}
                  <label className="fw-semibold mb-2 d-block">
                    Payment Method
                  </label>

                  <div className="d-flex gap-3 mb-3">
                    <label
                      className="d-flex align-items-center gap-2 px-3 py-2"
                      style={{
                        border: "1px solid #ddd",
                        borderRadius: 10,
                        cursor: "pointer",
                        background: customer.paymode === 1 ? "#fff5f5" : "#fff",
                        borderColor:
                          customer.paymode === 1 ? "#ff3b3b" : "#ddd",
                      }}
                    >
                      <input
                        type="radio"
                        name="paymode"
                        disabled={setsetpaymet}
                        checked={customer.paymode === 1}
                        onChange={() => handlePayMode(1)}
                      />
                      Online Payment
                    </label>

                    <label
                      className="d-flex align-items-center gap-2 px-3 py-2"
                      style={{
                        border: "1px solid #ddd",
                        borderRadius: 10,
                        cursor: "pointer",
                        background: customer.paymode === 0 ? "#fff5f5" : "#fff",
                        borderColor:
                          customer.paymode === 0 ? "#ff3b3b" : "#ddd",
                      }}
                    >
                      <input
                        type="radio"
                        name="paymode"
                        disabled={setsetpaymet}
                        checked={customer.paymode === 0}
                        onChange={() => handlePayMode(0)}
                      />
                      Pay Later
                    </label>
                  </div>

                  {/* Submit */}
                  <div className="d-flex gap-2 mt-3">
                    {/* Submit Button */}
                    <button
                      className="btn btn-danger flex-fill"
                      style={{
                        borderRadius: 10,
                        padding: "10px 0",
                        fontWeight: 600,
                      }}
                      onClick={placeOrder}
                    >
                      Pay again
                    </button>
                  </div>
                </>
              ) : (
                <>
                  {/* Payment Method */}
                  <label className="fw-semibold mb-2 d-block">
                    Payment Method
                  </label>

                  <div className="d-flex gap-3 mb-3">
                    <label
                      className="d-flex align-items-center gap-2 px-3 py-2"
                      style={{
                        border: "1px solid #ddd",
                        borderRadius: 10,
                        cursor: "pointer",
                        background: customer.paymode === 1 ? "#fff5f5" : "#fff",
                        borderColor:
                          customer.paymode === 1 ? "#ff3b3b" : "#ddd",
                      }}
                    >
                      <input
                        type="radio"
                        name="paymode"
                        checked={customer.paymode === 1}
                        onChange={() => handlePayMode(1)}
                      />
                      Online Payment
                    </label>

                    <label
                      className="d-flex align-items-center gap-2 px-3 py-2"
                      style={{
                        border: "1px solid #ddd",
                        borderRadius: 10,
                        cursor: "pointer",
                        background: customer.paymode === 0 ? "#fff5f5" : "#fff",
                        borderColor:
                          customer.paymode === 0 ? "#ff3b3b" : "#ddd",
                      }}
                    >
                      <input
                        type="radio"
                        name="paymode"
                        checked={customer.paymode === 0}
                        onChange={() => handlePayMode(0)}
                      />
                      Pay Later
                    </label>
                  </div>

                  {/* Submit */}
                  <div className="d-flex gap-2 mt-3">
                    {/* Submit Button */}
                    <button
                      className="btn btn-danger flex-fill"
                      style={{
                        borderRadius: 10,
                        padding: "10px 0",
                        fontWeight: 600,
                      }}
                      onClick={placeOrder}
                    >
                      Submit
                    </button>

                    {/* Clear Button */}
                    <button
                      className="btn btn-secondary flex-fill"
                      style={{
                        borderRadius: 10,
                        padding: "10px 0",
                        fontWeight: 600,
                      }}
                      onClick={() =>
                        setCustomer({
                          name: "",
                          mobile: "",
                          email: "",
                          address: "",
                        })
                      }
                    >
                      Clear
                    </button>
                  </div>
                </>
              )}
            </div>
          </>
        ) : (
          <div className="text-center mt-5 bg-white p-4 rounded shadow-sm">
            <h5 style={{ color: "#ff3b3b" }}>🛒 Cart is empty</h5>
            <button
              className="btn mt-3"
              style={{ background: "#ff3b3b", color: "#fff" }}
              onClick={() => navigate("/")}
            >
              Continue Shopping
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default CartPage;
