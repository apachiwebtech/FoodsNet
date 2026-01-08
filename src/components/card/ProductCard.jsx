import React, { useEffect, useState } from "react";
import "./ProductCard.css";
import { useCart } from "../context/CartContext";
import { useNavigate } from "react-router-dom";
import { BaseUrl } from "../../baseURL.jsx";

const ProductCard = ({ category }) => {
  const navigate = useNavigate();
  const { quantities, increaseQty, decreaseQty } = useCart();

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  /* =======================
     FETCH PRODUCTS
  ======================= */
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await fetch(`${BaseUrl}/backend.php`);
        const data = await res.json();

        if (data.status === "success") {
          setProducts(data.products);
        }
      } catch (err) {
        console.error("Product fetch error:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  /* =======================
     CATEGORY FILTER
  ======================= */
  const filteredProducts = category
    ? products.filter(
        (p) => p.category?.toLowerCase() === category.toLowerCase()
      )
    : products;

  /* =======================
     NAVIGATION
  ======================= */
  const goToProduct = (product) => {
    navigate(`/productpage/${product.product_id}`, {
      state: product,
    });
  };

  if (loading) {
    return <p style={{ textAlign: "center" }}>Loading products...</p>;
  }

  return (
    <div className="productcardList">
      {filteredProducts.map((product) => {
        const qty = quantities[product.product_id] || 0;

        return (
          <div key={product.product_id} className="cards">
            {/* IMAGE */}
            <div
              className="image-container"
              onClick={() => goToProduct(product)}
            >
              <img
                src={`${BaseUrl}/file.php?file=${product.upload_image}`}
                alt={product.title}
                className="pImage"
              />
            </div>

            {/* NAME */}
            <div
              className="pnames"
              onClick={() => goToProduct(product)}
            >
              {product.title}
            </div>

            {/* PRICE */}
            <div className="offer-price">
              <div className="price">
                ₹{product.discount_price}
                <span className="original-price">
                  ₹{product.price}
                </span>
              </div>
              <div className="gram">{product.unit}</div>
            </div>

            {/* CART */}
            {qty === 0 ? (
              <div className="addcart">
                <button
                  className="addcartbutton"
                  onClick={(e) => {
                    e.stopPropagation();
                    increaseQty(product.product_id);
                  }}
                >
                  Add +
                </button>
              </div>
            ) : (
              <div className="addcart quantity-controls">
                <div
                  className="qty-btn-leftS"
                  onClick={(e) => {
                    e.stopPropagation();
                    decreaseQty(product.product_id);
                  }}
                >
                  −
                </div>

                <span className="qty-value">{qty}</span>

                <div
                  className="qty-btn-rightS"
                  onClick={(e) => {
                    e.stopPropagation();
                    increaseQty(product.product_id);
                  }}
                >
                  +
                </div>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
};

export default ProductCard;
