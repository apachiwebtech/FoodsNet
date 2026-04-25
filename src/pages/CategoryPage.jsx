import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaArrowLeft, FaSearch } from "react-icons/fa";
import { useCart } from "../components/context/CartContext";
import Footer from "../components/Footer";
import FloatingCartButton from "./FloatingCartButton";
import { BaseUrl, ImgUrl, ImgUrlcategory } from "../baseURL";

const CategoryPage = () => {
  const [vendors, setVendors] = useState([]);
  const [categories, setCategories] = useState([]);
  const [selectedVendor, setSelectedVendor] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("");
  const [products, setProducts] = useState([]);
  const [menus, setMenus] = useState([]);
  const [activeMenu, setActiveMenu] = useState("All");
  const [searchTerm, setSearchTerm] = useState("");
  const [loading, setLoading] = useState(true);

  const navigate = useNavigate();
  const { quantities, increaseQty, decreaseQty } = useCart();

  /* ================= FETCH VENDORS ================= */
  const fetchVendors = async () => {
    try {
      const res = await fetch(`${BaseUrl}/backend.php`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fetchVendors: true,
          userId: localStorage.getItem("user_id"),
        }),
      });
      const data = await res.json();
      if (data.status === "success") {
        setVendors(data.vendors);
        const ids = data.vendors.map((v) => v.id).join(",");
        setSelectedVendor(ids);
        localStorage.setItem("vendor_ids", ids);
        fetchCategories(ids);
      }
    } catch (err) {
      console.error(err);
    }
  };

  /* ================= FETCH CATEGORIES ================= */
  const fetchCategories = async (vendorIds) => {
    try {
      const res = await fetch(`${BaseUrl}/backend.php`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fetchCategories: true,
          vendor_id: vendorIds,
        }),
      });
      const data = await res.json();
      if (data.status === "success") {
        setCategories(data.categories);
        if (data.categories.length > 0) {
          setSelectedCategory(data.categories[0].category_id);
          setActiveMenu(data.categories[0].category);
          fetchProducts(vendorIds, data.categories[0].category_id);
        }
      }
    } catch (err) {
      console.error(err);
    }
  };

  /* ================= FETCH PRODUCTS ================= */
  const fetchProducts = async (vendorId, categoryId) => {
    setLoading(true);
    try {
      const res = await fetch(`${BaseUrl}/backend.php`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fetchProducts: true,
          vendor_id: vendorId,
          category_id: categoryId,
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

  useEffect(() => {
    fetchVendors();
  }, []);

  /* ================= HANDLE CATEGORY CHANGE ================= */
  const handleCategoryChange = (catId, label) => {
    setSelectedCategory(catId);
    setActiveMenu(label);
    fetchProducts(selectedVendor, catId);
  };

  const filteredProducts = products.filter((p) =>
    p.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="bg-light min-vh-100">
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

      {/* MAIN BODY */}
      <div className="container-fluid mt-3">
        <div className="row">
          {/* LEFT CATEGORY LIST */}
          
          <div
            className="col-3"
            style={{
              overflowY: "auto",
              maxHeight: "calc(100vh - 120px)",
            }}
          >
            {categories.map((cat) => {
              const isActive = selectedCategory === cat.category_id;
              return (
                <div
                  key={cat.category_id}
                  className="text-center p-2 mb-2"
                  style={{
                    cursor: "pointer",
                    borderRadius: 12,
                    background: isActive ? "#ffe9e1" : "transparent",
                    border: isActive ? "1px solid #f3c6d3" : "1px solid transparent",
                    boxShadow: isActive ? "0 4px 10px rgba(135,0,79,0.15)" : "none",
                  }}
                  onClick={() => handleCategoryChange(cat.category_id, cat.category)}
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
            className="col-9"
            style={{
              overflowY: "auto",
              maxHeight: "calc(100vh - 120px)",
            }}
          >
            <h6 className="fw-semibold mb-2" style={{ color: "#87004f" }}>
              {activeMenu}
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
            ) : filteredProducts.length === 0 ? (
              <p className="text-center text-muted">No products found</p>
            ) : (
              <div className="row g-2">
                {filteredProducts.map((product) => {
                  const qty = quantities[product.product_id] || 0;
                  return (
                    <div key={product.product_id} className="col-6 col-md-4">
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
                          onClick={() => navigate(`/product/${product.product_id}`)}
                        />
                        <div className="card-body p-2 text-center">
                          <h6
                            className="mb-1"
                            style={{ fontSize: 13, cursor: "pointer" }}
                            onClick={() => navigate(`/product/${product.product_id}`)}
                          >
                            {product.title}
                          </h6>
                          <div className="text-muted" style={{ fontSize: 11 }}>
                            {product.vendor_name}
                          </div>
                          <div className="fw-bold mt-1">₹{product.price} {product.unit}</div>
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
      </div>

      <FloatingCartButton />
      <Footer />
    </div>
  );
};

export default CategoryPage;
