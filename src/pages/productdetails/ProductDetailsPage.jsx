import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { BaseUrl, ImgUrl } from "../../baseURL";
import { useCart } from "../../components/context/CartContext";
import Footer from "../../components/Footer";
import FloatingCartButton from "../FloatingCartButton";
import { FaArrowLeft } from "react-icons/fa";

const ProductDetailsPage = () => {
  const { id } = useParams();
  const productId = Number(id);
  const navigate = useNavigate();

  const { quantities, increaseQty, decreaseQty } = useCart();

  const [product, setProduct] = useState(null);
  const qty = product ? quantities[product.product_id] || 0 : 0;


  useEffect(() => {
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
      <p style={{ textAlign: "center", marginTop: 60, color: "#87004f" }}>
        Loading product...
      </p>
    );

  return (
    <div style={{ background: "#fff5f8", minHeight: "100vh" }}>
      {/* HEADER */}
      <div
        className="position-sticky top-0 text-center"
        style={{
          paddingTop: "calc(12px + env(safe-area-inset-top))", // ✅ safe area
          paddingBottom: 18,
          borderBottomLeftRadius: 20,
          borderBottomRightRadius: 20,
          background: "linear-gradient(135deg, #c7edd4, #f0bfbf)",
          zIndex: 1000,
        }}
      >
        {/* Back Button */}
        <button
          onClick={() => navigate(-1)}
          style={{
            position: "absolute",
            left: 15,
            top: "50%",
            transform: "translateY(-50%)",
            color: "#ff3b3b",
            width: 36,
            height: 36,
            borderRadius: "50%",
            border: "1px solid #eee",
            background: "#fff",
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
          style={{
            margin: 0,
            fontWeight: 600,
            padding: "0 70px", // keep space for back button
            whiteSpace: "nowrap",
            overflow: "hidden",
            textOverflow: "ellipsis",
            fontSize: 16,
          }}
        >
          {product.title}
        </h4>
      </div>



      {/* CONTENT */}
      <div className="container p-3">
        {/* IMAGE */}
        <div
          style={{
            background: "#fff",
            borderRadius: 16,
            padding: 14,
            textAlign: "center",
            marginBottom: 14,
          }}
        >
          <img
            src={`${ImgUrl}${product.upload_image}`}
            alt={product.title}
            style={{ maxHeight: 240, width: "100%", objectFit: "contain" }}
          />
        </div>

        {/* INFO */}
        <div
          style={{
            background: "#fff",
            borderRadius: 16,
            padding: 16,
          }}
        >
          {/* CATEGORY CHIP */}
          {/* <span
            style={{
              background: "#ffe1ec",
              color: "#87004f",
              padding: "4px 12px",
              borderRadius: 20,
              fontSize: 12,
              fontWeight: 600,
            }}
          >
            {product.category_name || "Product"}
          </span> */}

          <h5 style={{ marginTop: 10, fontWeight: 600 }}>
            {product.title}
          </h5>

          <p style={{ fontSize: 13, color: "#777" }}>
            Sold by {product.vendor_name}
          </p>

          <h4 className="text-success" style={{ fontWeight: 700 }}>
            ₹{product.price} {product.unit}
          </h4>

          {/* <p style={{ fontSize: 13 }}>Unit: {product.unit}</p> */}

          {/* CART */}
          {qty === 0 ? (
            <button
              onClick={() => increaseQty(product.product_id)}
              className="btn btn-sm btn-outline-danger mt-2 w-100"
              style={{ maxWidth: "110px" }}
            >
              Add
            </button>
          ) : (
            <div
              className="d-flex justify-content-between align-items-center border rounded mt-2 px-1"
              style={{ width: "110px", height: "32px" }}
            >
              <button
                className="btn btn-sm btn-danger px-2 py-0"
                onClick={() => decreaseQty(product.product_id)}
              >
                −
              </button>

              <strong style={{ fontSize: "14px" }}>{qty}</strong>

              <button
                className="btn btn-sm btn-danger px-2 py-0"
                onClick={() => increaseQty(product.product_id)}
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
      </div>
      <FloatingCartButton />
      <Footer />
    </div>
  );
};

export default ProductDetailsPage;
