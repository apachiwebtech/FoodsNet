import React, { useEffect, useState } from "react";
import Footer from "../components/Footer";
import { FaSearch, FaArrowLeft } from "react-icons/fa";
import { useCart } from "../components/context/CartContext";
import { useNavigate } from "react-router-dom";
import { BaseUrl, ImgUrl, ImgUrlcategory } from "../baseURL";
import FloatingCartButton from "./FloatingCartButton";

const CategoryPage = () => {
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");

  const { quantities, increaseQty, decreaseQty } = useCart();
  const navigate = useNavigate();

  /* FETCH CATEGORIES */
  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const res = await fetch(`${BaseUrl}/backend.php`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ fetchCategories: true }),
        });
        const data = await res.json();
        if (data.status === "success") {
          setCategories(data.categories);
          setSelectedCategory(data.categories[0]);
        }
      } catch (err) {
        console.error(err);
      }
    };
    fetchCategories();
  }, []);

  /* FETCH PRODUCTS */
  useEffect(() => {
    if (!selectedCategory) return;
    setLoading(true);

    const fetchProducts = async () => {
      try {
        const res = await fetch(`${BaseUrl}/backend.php`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            fetchProducts: true,
            category_id: selectedCategory.category_id,
          }),
        });
        const data = await res.json();
        setProducts(data.status === "success" ? data.products : []);
      } catch (err) {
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
    <div
      className="container-fluid p-0"
      style={{
        background: "#f8f9fa",
        height: "100vh",
        overflow: "hidden",
      }}
    >


      {/* HEADER */}
    <div
  className="px-3 pt-3 pb-3 bg-white"
  style={{
    paddingTop: "calc(12px + env(safe-area-inset-top))",
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 20,
    background: "linear-gradient(135deg, #c7edd4, #f0bfbf)",
    boxShadow: "0 2px 6px rgba(0,0,0,0.1)",
    zIndex: 1000,
  }}
>
  <div className="d-flex align-items-center position-relative mb-2">
    {/* Back Button */}
    <button
      onClick={() => navigate(-1)}
      className="btn btn-light rounded-circle d-flex justify-content-center align-items-center position-absolute start-0"
      style={{ width: 36, height: 36, border: "1px solid #eee", padding: 0, color: "#ff3b3b" }}
    >
      <FaArrowLeft size={16} />
    </button>

    {/* Title */}
    <h4
      className="mb-0 fw-semibold text-dark text-center text-truncate"
      style={{ padding: "0 50px" }}
    >
      All Categories
    </h4>
  </div>
</div>


      {/* BODY */}
      <div
        className="row g-0 mt-2"
        style={{
          height: "calc(100vh - 150px)", // header + footer height
        }}
      >


        {/* LEFT CATEGORY LIST (HOMEPAGE COLORS) */}
        <div
          className="col-3 border-end"
          style={{
            height: "100%",
            overflowY: "auto",
            WebkitOverflowScrolling: "touch",
          }}
        >

          {categories.map((cat) => {
            const isActive =
              selectedCategory?.category_id === cat.category_id;

            return (
              <div
                key={cat.category_id}
                onClick={() => setSelectedCategory(cat)}
                className="text-center p-2"
                style={{
                  cursor: "pointer",
                  borderRadius: 12,
                  margin: 6,
                  background: isActive ? "#ffe9e1" : "transparent",
                  boxShadow: isActive
                    ? "0 4px 10px rgba(135,0,79,0.15)"
                    : "none",
                  border: isActive ? "1px solid #f3c6d3" : "1px solid transparent",
                }}
              >
                <img
                  src={`${ImgUrlcategory}${cat.upload_image}`}
                  alt={cat.category}
                  style={{ width: 45, height: 40, objectFit: "contain" }}
                />
                <div
                  style={{
                    fontSize: 12,
                    fontWeight: 600,
                    color: isActive ? "#87004f" : "#666",
                  }}
                >
                  {cat.category}
                </div>
              </div>
            );
          })}
        </div>

        {/* RIGHT PRODUCTS */}
        <div
          className="col-9 p-2"
          style={{
            height: "100%",
            overflowY: "auto",
            WebkitOverflowScrolling: "touch",
          }}
        >


          <h6 className="fw-semibold mb-2" style={{ color: "#87004f" }}>
            {selectedCategory?.category}
          </h6>
          {/* SEARCH BAR */}
          <div
            className="input-group mb-2"
            style={{
              borderRadius: 10,
              overflow: "hidden",
              border: "1px solid #ddd",
            }}
          >
            <span className="input-group-text bg-white border-0 text-muted">
              <FaSearch />
            </span>

            <input
              type="text"
              className="form-control border-0"
              placeholder="Search products"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              style={{
                outline: "none",
                boxShadow: "none",
                fontSize: 14,
              }}
            />

            {searchTerm && (
              <span
                className="input-group-text bg-white border-0 text-muted"
                style={{ cursor: "pointer" }}
                onClick={() => setSearchTerm("")}
              >
                ✖
              </span>
            )}
          </div>
          {loading ? (
            <p className="text-center text-muted">Loading...</p>
          ) : (
            <div className="row g-2">
              {products
                .filter((p) =>
                  p.title.toLowerCase().includes(searchTerm.toLowerCase())
                )
                .map((product) => {
                  const qty = quantities[product.product_id] || 0;
                  return (
                    <div key={product.product_id} className="col-6">
                      <div className="card shadow-sm h-100">
                        <img
                          src={`${ImgUrl}${product.upload_image}`}
                          alt={product.title}
                          className="mx-auto mt-2"
                          style={{
                            height: 80,
                            objectFit: "contain",
                            cursor: "pointer",
                          }}
                          onClick={() => goToProduct(product)}
                        />

                        <div className="card-body p-2 text-center">
                          <h6
                            className="mb-1"
                            style={{ fontSize: 13, cursor: "pointer" }}
                            onClick={() => goToProduct(product)}
                          >
                            {product.title}
                          </h6>

                          <div className="text-muted" style={{ fontSize: 11 }}>
                            {product.vendor_name}
                          </div>

                          <div className="fw-bold mt-1">
                            ₹{product.price}
                          </div>

                          {qty === 0 ? (
                            <button
                              className="btn btn-sm btn-outline-danger w-100 mt-2"
                              onClick={() => increaseQty(product.product_id)}
                            >
                              Add +
                            </button>
                          ) : (
                            <div className="d-flex justify-content-between align-items-center mt-2">
                              <button
                                className="btn btn-sm btn-outline-danger"
                                onClick={() => decreaseQty(product.product_id)}
                              >
                                −
                              </button>
                              <span className="fw-bold">{qty}</span>
                              <button
                                className="btn btn-sm btn-outline-danger"
                                onClick={() => increaseQty(product.product_id)}
                              >
                                +
                              </button>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })}
            </div>
          )}
        </div>
      </div>

      <FloatingCartButton />
      <Footer />
    </div>
  );
};

export default CategoryPage;
