import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { FaHeart, FaShareAlt } from "react-icons/fa";
import { BaseUrl, ImgUrl } from "../../baseURL";
import { useCart } from "../../components/context/CartContext";
import Footer from "../../components/Footer";

const ProductDetailsPage = () => {
  const { id } = useParams();
  const productId = Number(id);
  const navigate = useNavigate();
  const {
    quantities,
    increaseQty,
    decreaseQty,
    cartCount,
  } = useCart();


  const [product, setProduct] = useState(null);
  const qty = product ? quantities[product.product_id] || 0 : 0;



  const theme = {
    bg: "#ffe9e1",
    light: "#fff0f5",
    primary: "#87004f",
  };

  useEffect(() => {
    if (!productId) return;

    fetch(`${BaseUrl}/backend.php`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        fetchSingleProduct: true,
        product_id: productId,
      }),
    })
      .then((res) => res.json())
      .then((data) => {
        if (data.status === "success") setProduct(data.product);
      });
  }, [productId]);

  if (!product)
    return (
      <p style={{ textAlign: "center", marginTop: 60, color: theme.primary }}>
        Loading product...
      </p>
    );

  return (
    <div  style={{background: "#FFE9E1"}}>
      <div
        className="position-relative text-center"
        style={{
          background: "linear-gradient(135deg,#87004f,#b10065)",
          padding: "25px 0",
          color: "#fff",
          borderBottomLeftRadius: 30,
          borderBottomRightRadius: 30,
          position: "sticky",
          top: 0,
          zIndex: 10,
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
          <i className="bi bi-arrow-left"></i>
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
          {product.title}
        </h4>

        {/* Right Icons (Cart / Heart) */}
        <div
          style={{
            position: "absolute",
            top: "50%",
            right: 15,
            transform: "translateY(-50%)",
            display: "flex",
            gap: 10,
            alignItems: "center",
          }}
        >
          {/* Cart Button */}
          <div style={{ position: "relative" }}>
            <button
              onClick={() => navigate("/cartpage")}
              style={{
                width: 36,
                height: 36,
                borderRadius: "50%",
                border: "none",
                background: "#fff",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                cursor: "pointer",
                boxShadow: "0 3px 8px rgba(0,0,0,0.12)",
              }}
            >
              <i className="bi bi-cart3" style={{ fontSize: 15, color: "#87004f" }} />
            </button>
            {cartCount > 0 && (
              <span
                style={{
                  position: "absolute",
                  top: -5,
                  right: -5,
                  background: "#fff",
                  color: "#87004f",
                  fontSize: 10,
                  fontWeight: 600,
                  padding: "2px 6px",
                  borderRadius: 20,
                  minWidth: 16,
                  textAlign: "center",
                }}
              >
                {cartCount}
              </span>
            )}
          </div>
        </div>
      </div>


      <div
        style={{
          background: theme.bg,
          minHeight: "100vh",
          padding: 12,
        }}
      >

        {/* PRODUCT IMAGE */}
        <div
          style={{
            background: "#fff",
            borderRadius: 18,
            padding: 16,
            boxShadow: "0 6px 18px rgba(0,0,0,0.12)",
            textAlign: "center",
            marginBottom: 14,
          }}
        >
          <img
            src={`${ImgUrl}${product.upload_image}`}
            alt={product.title}
            style={{
              maxHeight: 260,
              objectFit: "contain",
              width: "100%",
            }}
          />
        </div>

        {/* PRODUCT INFO */}
        <div
          style={{
            background: "#fff",
            borderRadius: 18,
            padding: 16,
            boxShadow: "0 6px 18px rgba(0,0,0,0.12)",
          }}
        >
          <h5 style={{ fontWeight: 600 }}>{product.title}</h5>
          <p style={{ fontSize: 13, color: "#777", marginBottom: 6 }}>
            Sold by {product.vendor_name}
          </p>

          <div style={{ marginBottom: 10 }}>
            <span
              style={{
                fontSize: 22,
                fontWeight: 700,
                color: theme.primary,
              }}
            >
              ₹{product.price}
            </span>
          </div>

          <p style={{ fontSize: 13 }}>Unit: {product.unit}</p>

          {/* CART BUTTON */}
          {qty === 0 ? (
            <button
              onClick={() => increaseQty(product.product_id)}
              style={{
                width: "100%",
                padding: "10px 0",
                borderRadius: 30,
                border: "none",
                background: theme.primary,
                color: "#fff",
                fontWeight: 600,
              }}
            >
              Add to Cart
            </button>
          ) : (
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: 14,
                marginTop: 10,
              }}
            >
              <button
                onClick={() => decreaseQty(product.product_id)}
                style={{
                  width: 36,
                  height: 36,
                  borderRadius: "50%",
                  border: "none",
                  background: theme.primary,
                  color: "#fff",
                  fontSize: 18,
                }}
              >
                −
              </button>

              <span style={{ fontWeight: 600 }}>{qty}</span>

              <button
                onClick={() => increaseQty(product.product_id)}
                style={{
                  width: 36,
                  height: 36,
                  borderRadius: "50%",
                  border: "none",
                  background: theme.primary,
                  color: "#fff",
                  fontSize: 18,
                }}
              >
                +
              </button>
            </div>
          )}

          {/* DESCRIPTION */}
          <div style={{ marginTop: 16 }}>
            <h6>Description</h6>
            <p style={{ fontSize: 14, color: "#555" }}>
              {product.description}
            </p>
          </div>
        </div>

        <Footer />
      </div>
    </div>
  );
};

export default ProductDetailsPage;
