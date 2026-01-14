import React, { useEffect, useState } from "react";
import { useCart } from "../components/context/CartContext";
import { BaseUrl, ImgUrl } from "../baseURL";
import { useNavigate } from "react-router-dom";
import { FaArrowLeft } from "react-icons/fa";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

const CartPage = () => {
  const navigate = useNavigate();
  const { quantities, increaseQty, decreaseQty, removeFromCart, clearCart } =
    useCart();

  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [clients, setClients] = useState([]);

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
  if (mode === 0) toast.info("You selected COD");
  if (mode === 1) toast.info("You selected Online Payment");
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

  const grandTotal = items.reduce(
    (sum, p) => sum + p.price * quantities[p.product_id],
    0
  );

  /* ================= PLACE ORDER ================= */
  const placeOrder = async () => {
    if (!customer.name || !customer.mobile || !customer.address || customer.paymode === "") {
      toast.error("Please fill delivery details");
      return;
    }

    const res = await fetch(`${BaseUrl}/backend.php`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        placeOrder: true,
        customer,
        cart: quantities,
        total: grandTotal,
      }),
    });

    const data = await res.json();
    if (data.status !== "success") {
      toast.error(data.message || "Order failed");
      return;
    }

    if (customer.paymode === 0) {
      toast.success("Order placed successfully (COD)");
      clearCart();
      setTimeout(() => navigate("/payment-success"), 1500);
      return;
    }

    const loaded = await loadRazorpayScript();
    if (!loaded) {
      toast.error("Razorpay failed to load");
      return;
    }

    const options = {
      key: "rzp_live_Rhs4osejOitr7c",
      amount: grandTotal * 100,
      currency: "INR",
      name: customer.name,
      description: `Order #${data.order_no}`,
      order_id: data.razorpayOrderId,
      prefill: {
        name: customer.name,
        email: customer.email,
        contact: customer.mobile,
      },
      handler: async (response) => {
        const verify = await fetch(`${BaseUrl}/backend.php  `, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            razorpay_payment_id: response.razorpay_payment_id,
            razorpay_order_id: response.razorpay_order_id,
            razorpay_signature: response.razorpay_signature,
            order_id: data.order_id,
          }),
        });
        const result = await verify.json();
        if (result.status === "success") {
          toast.success("Payment successful");
          clearCart();
           setTimeout(() => navigate("/payment-success", { state: { order_no: data.order_no, amount: grandTotal } }), 1500);
        } else {
          toast.error("Payment verification failed");
        }
      },
      theme: { color: "#ff3b3b"},
    };

    new window.Razorpay(options).open();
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
          padding: "26px 0",
          borderBottomLeftRadius: 22,
          borderBottomRightRadius: 22,
          zIndex: 1000,
        }}
      >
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
          }}
        >
          <FaArrowLeft />
        </button>
        <h4 className="m-0 fw-bold">Shopping Cart</h4>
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
                    <button className="btn btn-sm btn-outline-danger" onClick={() => {decreaseQty(p.product_id); toast.info("Quantity decreased")}}>−</button>
                    <strong>{quantities[p.product_id]}</strong>
                    <button className="btn btn-sm btn-outline-danger" onClick={() => {increaseQty(p.product_id); toast.info("Quantity increased")}}>+</button>
                  </div>
                </div>

                <div className="text-end">
                  <strong>₹{p.price * quantities[p.product_id]}</strong>
                  <br />
                  <button className="btn btn-sm btn-outline-danger mt-1" onClick={() => {removeFromCart(p.product_id); toast.info("Item removed from cart")}}>
                    Remove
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
              <span>Total</span>
              <span>₹{grandTotal}</span>
            </div>

            {/* ================= CHECKOUT DETAILS ================= */}
            <div
              style={{
                background: "#fff",
                borderRadius: 14,
                padding: 12,
                boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
              }}
            >
              <h6 style={{ color: "#ff3b3b", fontWeight: 600 }}>
                Delivery Details
              </h6>

              <select
                className="form-control mb-2"
                value={customer.name}
                onChange={(e) => onClientChange(e.target.value)}
              >
                <option value="">Select Customer</option>
                {clients.map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>

              <input className="form-control mb-2" value={customer.email} readOnly />
              <input className="form-control mb-2" value={customer.mobile} readOnly />
              <textarea className="form-control mb-3" rows="3" value={customer.address} readOnly />

              <div className="mb-3">
  <label className="me-3">
    <input
      type="radio"
      name="paymode"
      checked={customer.paymode === 1}
      onChange={() => handlePayMode(1)}
    /> Online
  </label>
  <label>
    <input
      type="radio"
      name="paymode"
      checked={customer.paymode === 0}
      onChange={() => handlePayMode(0)}
    /> COD
  </label>
</div>


              <button
                className="btn w-100"
                style={{ background: "#ff3b3b", color: "#fff", fontWeight: 600 }}
                onClick={placeOrder}
              >
                Place Order
              </button>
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
