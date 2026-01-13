import React, { useEffect, useState } from "react";
import { useCart } from "../components/context/CartContext";
import { BaseUrl, ImgUrl } from "../baseURL";
import { useNavigate } from "react-router-dom";

const CartPage = () => {
  const navigate = useNavigate();
  const { quantities, increaseQty, decreaseQty, removeFromCart, clearCart } =
    useCart();

  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [clients, setClients] = useState([]);

  const agent_id = localStorage.getItem("user_id"); // same as PHP session

  const [customer, setCustomer] = useState({
    name: "",
    email: "",
    mobile: "",
    address: "",
    paymode: "", // 1 = Online, 0 = COD
  });

  const loadRazorpayScript = () => {
    return new Promise((resolve) => {
      if (window.Razorpay) {
        resolve(true);
        return;
      }
      const script = document.createElement("script");
      script.src = "https://checkout.razorpay.com/v1/checkout.js";
      script.onload = () => resolve(true);
      script.onerror = () => resolve(false);
      document.body.appendChild(script);
    });
  };


  const theme = {
    bg: "#ffe9e1",
    primary: "#87004f",
    light: "#fff0f5",
    accent: "#ff69b4",
  };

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
    if (name === "") {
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

    if (!name) return;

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
    if (
      !customer.name ||
      !customer.mobile ||
      !customer.address ||
      customer.paymode === ""
    ) {
      alert("Please fill delivery details");
      return;
    }

    // 1️⃣ Create order in backend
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
      alert("Failed to place order: " + data.message);
      return;
    }

    // 2️⃣ COD
    if (customer.paymode === 0) {
      alert("Order placed successfully (COD)");
      clearCart();
      navigate("/");
      return;
    }

    // 3. Load Razorpay script
    const loaded = await loadRazorpayScript();
    if (!loaded) {
      alert("Razorpay SDK failed to load. Are you online?");
      return;
    }


    // 3️⃣ Online Payment (Razorpay)
    const options = {
      key: "rzp_test_YOUR_KEY_HERE", // Replace with your Razorpay Key from PHP config
      amount: grandTotal * 100,
      currency: "INR",
      name: customer.name,
      description: `Order #${data.order_no}`,
      order_id: data.razorpayOrderId, // from backend
      prefill: {
        name: customer.name,
        email: customer.email,
        contact: customer.mobile,
      },
      handler: async function (response) {
        // 4️⃣ Verify payment
        const verify = await fetch(`${BaseUrl}/verify_payment.php`, {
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
          alert("Payment successful & order confirmed!");
          clearCart();
          navigate("/");
        } else {
          alert("Payment verification failed!");
        }
      },
      theme: { color: theme.primary },
    };

    const rzp = new window.Razorpay(options);
    rzp.open();
  };

  if (loading)
    return (
      <p style={{ textAlign: "center", marginTop: 60, color: theme.primary }}>
        Loading cart...
      </p>
    );

  return (

    <div style={{ background: "#FFE9E1" }}>
      <div
        className="position-fixed text-center"
        style={{
          top: 0,
          left: 0,
          right: 0,
          background: "linear-gradient(135deg,#87004f,#b10065)",
          padding: "25px 0",
          color: "#fff",
          borderBottomLeftRadius: 30,
          borderBottomRightRadius: 30,
          zIndex: 1000,
        }}
      >
        {/* Back Button */}
        <button
          onClick={() => navigate(-1)}
          style={{
            position: "absolute",
            top: "50%",
            left: 15,
            transform: "translateY(-50%)",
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
          ←
        </button>

        {/* Title */}
        <h4
          style={{
            margin: 0,
            fontWeight: 600,
            fontSize: 16,
            whiteSpace: "nowrap",
            overflow: "hidden",
            textOverflow: "ellipsis",
          }}
        >
          Shopping Cart
        </h4>
      </div>


      <div style={{ background: theme.bg, minHeight: "100vh", padding: 12, paddingTop: 85 }}>

        {items.length > 0 ? (
          <>
            {/* ITEMS */}
            {items.map((p) => (
              <div
                key={p.product_id}
                style={{
                  background: "#fff",
                  borderRadius: 14,
                  padding: 10,
                  marginBottom: 12,
                  boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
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
                    background: theme.light,
                    borderRadius: 12,
                    padding: 6,
                  }}
                />

                <div style={{ flex: 1 }}>
                  <h6 style={{ margin: "0 0 4px", fontSize: 14 }}>{p.title}</h6>
                  <p style={{ fontSize: 12, margin: 0 }}>₹{p.price}</p>

                  <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                    <button
                      className="btn btn-outline-secondary btn-sm"
                      onClick={() => decreaseQty(p.product_id)}
                    >
                      −
                    </button>
                    <span style={{ fontWeight: 600 }}>
                      {quantities[p.product_id]}
                    </span>
                    <button
                      className="btn btn-outline-secondary btn-sm"
                      onClick={() => increaseQty(p.product_id)}
                    >
                      +
                    </button>
                  </div>
                </div>

                <div style={{ textAlign: "right" }}>
                  <p style={{ fontWeight: 600 }}>
                    ₹{p.price * quantities[p.product_id]}
                  </p>
                  <button
                    className="btn btn-outline-danger btn-sm"
                    onClick={() => removeFromCart(p.product_id)}
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))}

            {/* TOTAL */}
            <div
              style={{
                background: theme.light,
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

            {/* CHECKOUT */}
            <div
              style={{
                background: "#fff",
                borderRadius: 14,
                padding: 12,
                boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
              }}
            >
              <h6 style={{ color: theme.primary }}>Delivery Details</h6>

              <select
                className="form-control mb-2"
                value={customer.name}
                onChange={(e) => onClientChange(e.target.value)}
              >
                <option value="">Select Customer</option>
                {clients.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>

              <input
                className="form-control mb-2"
                value={customer.email}
                placeholder="Customer Email"
                readOnly
              />

              <input
                className="form-control mb-2"
                value={customer.mobile}
                placeholder="Mobile Number"
                readOnly
              />

              <textarea
                className="form-control mb-3"
                rows="3"
                value={customer.address}
                placeholder="Full Address"
                readOnly
              />

              <div className="mb-3">
                <input
                  type="radio"
                  name="paymode"
                  onChange={() => setCustomer({ ...customer, paymode: 1 })}
                />{" "}
                Online Payment &nbsp;&nbsp;
                <input
                  type="radio"
                  name="paymode"
                  onChange={() => setCustomer({ ...customer, paymode: 0 })}
                />{" "}
                COD
              </div>

              <button
                className="btn w-100"
                style={{
                  background: theme.primary,
                  color: "#fff",
                  fontWeight: 600,
                }}
                onClick={placeOrder}
              >
                Place Order
              </button>
            </div></>
        ) : (
          /* EMPTY CART MESSAGE */
          <div
            style={{
              background: "#fff",
              borderRadius: 14,
              padding: 30,
              textAlign: "center",
              marginTop: 60,
              boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
            }}
          >
            <h5 style={{ color: theme.primary }}>🛒 Your cart is empty</h5>
            <p style={{ fontSize: 14, marginBottom: 15 }}>
              Looks like you haven’t added anything yet
            </p>
            <button
              className="btn"
              style={{ background: theme.primary, color: "#fff" }}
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
