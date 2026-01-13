import React, { useEffect, useState } from "react";
import "./pagesCss/CategoryPage.css";

import Footer from "../components/Footer";
import { FaHeart, FaSearch, FaHome, FaTh, FaArrowLeft } from "react-icons/fa";
import { useCart } from "../components/context/CartContext";
import { useNavigate } from "react-router-dom";
import { BaseUrl, ImgUrl } from "../baseURL";
import FloatingCartButton from "./FloatingCartButton";

const CategoryPage = () => {
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  const { quantities, increaseQty, decreaseQty, showCartButton, isCartButtonSmall } = useCart();
  const navigate = useNavigate();

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const res = await fetch(`${BaseUrl}/backend.php`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ fetchCategories: true }),
        });
        const data = await res.json();
        if (data.status === "success") setCategories(data.categories);
        if (data.categories.length > 0) {
          setSelectedCategory(data.categories[0]);
        }
      } catch (err) {
        console.error("Category fetch error:", err);
      }
    };
    fetchCategories();
  }, []);

  useEffect(() => {
    const fetchProducts = async () => {
      if (!selectedCategory) return;
      setLoading(true);
      try {
        const res = await fetch(`${BaseUrl}/backend.php`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ fetchProducts: true, category_id: selectedCategory.category_id }),
        });
        const data = await res.json();
        if (data.status === "success") setProducts(data.products);
        else setProducts([]);
      } catch (err) {
        console.error("Product fetch error:", err);
        setProducts([]);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, [selectedCategory]);

 const goToProduct = (product) => {
  navigate(`/product/${product.product_id}`);
};


  return (
    <div className="category-container pb-5">
      <div
  className="position-relative text-center mb-3"
  style={{
    background: "linear-gradient(135deg,#87004f,#b10065)",
    padding: "25px 0",
    color: "#fff",
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
  }}
>
  {/* Optional Back Button */}
  
  <button
    className="position-absolute top-0 start-0 m-3"
    onClick={() => window.history.back()}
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
         All Categories
        </h4>
</div>




      {/* CONTENT */}
      <div className="category-content">
        {/* LEFT CATEGORY LIST */}
        <div className="category-list">
          {categories.map((cat) => (
            <div
              key={cat.category_id}
              className={`category-item ${selectedCategory?.category_id === cat.category_id ? "active" : ""}`}
              onClick={() => setSelectedCategory(cat)}
            >
              {cat.upload_image && <img src={`${ImgUrl}${cat.upload_image}`} alt={cat.category} />}
              <span>{cat.category}</span>
            </div>
          ))}
        </div>

        {/* RIGHT PRODUCT PANEL */}
        <div className="product-panel">
          {selectedCategory ? (
            <>
              <h3 className="">{selectedCategory.category}</h3>
              {loading ? (
                <p className="text-center text-muted">Loading products...</p>
              ) : products.length === 0 ? (
                <p className="text-center text-muted">Products coming soon!</p>
              ) : (
                <div className="row g-3 pt-0">
                  {products.map((product) => {
                    const qty = quantities[product.product_id] || 0;
                    return (
                      <div key={product.product_id} className="col-6 col-md-6">
                        <div className="card shadow-sm">
                          <img
                            src={`${ImgUrl}${product.upload_image}`}
                            className="card-img-top mt-1"
                            alt={product.title}
                            style={{ cursor: "pointer", objectFit: "contain", height: "80px" }}
                            onClick={() => goToProduct(product)}
                          />
                          <div className="card-body text-center p-1">
                            <h6
                              className="card-title"
                              style={{ cursor: "pointer" }}
                              onClick={() => goToProduct(product)}
                            >
                              {product.title}
                            </h6>
                            <p className="text-muted mb-0" style={{ fontSize: "0.8rem" }}>
                              {product.vendor_name}
                            </p>
                            <div className="mb-2">
                              <span className="fw-bold me-2">₹{product.price}</span>
                            </div>

                            {qty === 0 ? (
                              <div className="addcart w-100">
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
                              <div className="addcart quantity-controls w-100">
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
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </>
          ) : (
            <p className="text-center text-muted">Select a category to see products</p>
          )}
        </div>

      </div>

      <FloatingCartButton />
      <Footer />
    </div>
  );
};

export default CategoryPage;
