import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { FaUser, FaSearch, FaShoppingCart } from "react-icons/fa";
import Slider from "react-slick";
import { useCart } from "../components/context/CartContext";
import Footer from "../components/Footer";
import FloatingCartButton from "./FloatingCartButton.jsx";
import { BaseUrl, ImgUrl } from "../baseURL.jsx";
import logo from "../components/assets/Aarya_Foods_Logo_02.png";

const Homepage = () => {
  const [products, setProducts] = useState([]);
  const [vendors, setVendors] = useState([]);
  const [menus, setMenus] = useState([]);
  const [selectedVendor, setSelectedVendor] = useState("");
  const [activeMenu, setActiveMenu] = useState("All");
  const [searchTerm, setSearchTerm] = useState("");
  const [loading, setLoading] = useState(true);

  const navigate = useNavigate();
  const { quantities, increaseQty, decreaseQty } = useCart();

  /* ================= FETCH PRODUCTS ================= */
  const fetchProducts = async (vendor_id = "", category_id = "") => {
    setLoading(true);
    try {
      const res = await fetch(`${BaseUrl}/backend.php`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fetchProducts: true,
          vendor_id: vendor_id || null,
          category_id: category_id || null,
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

  /* ================= FETCH VENDORS ================= */
  useEffect(() => {
    fetch(`${BaseUrl}/backend.php`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ fetchVendors: true }),
    })
      .then((r) => r.json())
      .then((d) => d.status === "success" && setVendors(d.vendors));
  }, []);

  /* ================= FETCH CATEGORIES ================= */
  useEffect(() => {
    fetch(`${BaseUrl}/backend.php`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        fetchCategories: true,
        vendor_id: selectedVendor || null,
      }),
    })
      .then((r) => r.json())
      .then((d) => {
        if (d.status === "success") {
          setMenus([
            { id: "", label: "All" },
            ...d.categories.map((c) => ({
              id: c.category_id,
              label: c.category,
            })),
          ]);
          setActiveMenu("All");
        }
      });
  }, [selectedVendor]);

  /* ================= LOAD PRODUCTS ================= */
  useEffect(() => {
    const catId = menus.find((m) => m.label === activeMenu)?.id || "";
    fetchProducts(selectedVendor, catId);
  }, [activeMenu, selectedVendor, menus]);

  const filteredProducts = products.filter((p) =>
    p.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const sliderSettings = {
    dots: true,
    infinite: true,
    autoplay: true,
    arrows: false,
  };


  return (
    <div className="bg-light min-vh-100">
      <div
        className="bg-white shadow-sm sticky-top"
        style={{ borderBottomLeftRadius: 20, borderBottomRightRadius: 20, background: "linear-gradient(135deg, #c7edd4, #f0bfbf)", }}
      >
        <div className="container py-3">
          <div className="d-flex justify-content-between align-items-center ">
            <img
              src={logo}
              alt="Logo"
              className="img-fluid"
              style={{ maxHeight: "40px", objectFit: "contain" }}
            />
            <button
              className="btn btn-light"
              style={{
                width: 42,
                height: 42,
                borderRadius: "50%",
                border: "1px solid #eee",
                background: "#f3dbdb"
              }}
              onClick={() => navigate("/Profile")}
            >
              <FaUser />
            </button>
          </div>

          {/* Search */}
          <div
            className="input-group mt-3"
            style={{
              borderRadius: 14,
              overflow: "hidden",
              boxShadow: "0 2px 6px rgba(0,0,0,0.08)",
            }}
          >
            {/* Search Icon */}
            <span className="input-group-text bg-white border-0">
              <FaSearch />
            </span>

            {/* Input */}
            <input
              type="text"
              className="form-control border-0"
              placeholder="Search for products"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              style={{ fontSize: 15 }}
            />

            {/* Clear Button */}
            {searchTerm && (
              <span
                className="input-group-text bg-white border-0"
                style={{
                  cursor: "pointer",
                  fontSize: 16,
                  color: "#999",
                }}
                onClick={() => setSearchTerm("")}
              >
                ✖
              </span>
            )}
          </div>


        </div>
      </div>

      {/* Vendors Section */}
      <div className="mt-3 container">
        {/* Heading */}
        <hr style={{ borderTop: "2px solid #ff3b3b", margin: "0 0 10px 0" }} />

        {/* Vendors Buttons */}
        <div
          className="d-flex gap-2"
          style={{
            overflowX: "auto",
            paddingBottom: 5,
            scrollbarWidth: "none",
          }}
        >
          {/* All Vendors Button */}
          <button
            onClick={() => {
              setSelectedVendor("");
              setActiveMenu("All");
            }}
            className="btn"
            style={{
              whiteSpace: "nowrap",
              borderRadius: 20,
              padding: "6px 14px",
              fontSize: 13,
              fontWeight: 500,
              background: selectedVendor === "" ? "#ff3b3b" : "#fff",
              color: selectedVendor === "" ? "#fff" : "#ff3b3b",
              border: "1px solid #ff3b3b",
              boxShadow:
                selectedVendor === "" ? "0 4px 10px rgba(255,59,59,0.35)" : "none",
              transition: "all 0.2s ease",
            }}
          >
            All Vendors
          </button>

          {vendors.map((vendor) => {
            const isActive = selectedVendor === vendor.id;
            return (
              <button
                key={vendor.id}
                onClick={() => {
                  setSelectedVendor(vendor.id);
                  setActiveMenu("All");
                }}
                className="btn"
                style={{
                  whiteSpace: "nowrap",
                  borderRadius: 20,
                  padding: "6px 14px",
                  fontSize: 13,
                  fontWeight: 500,
                  background: isActive ? "#ff3b3b" : "#fff",
                  color: isActive ? "#fff" : "#ff3b3b",
                  border: "1px solid #ff3b3b",
                  boxShadow: isActive
                    ? "0 4px 10px rgba(255,59,59,0.35)"
                    : "none",
                  transition: "all 0.2s ease",
                }}
              >
                {vendor.company_name}
              </button>
            );
          })}
        </div>
      </div>

      {/* Categories */}
      <div className="mt-1 container">
        {/* Heading */}
        <hr
          style={{
            borderTop: "2px solid #ff3b3b",
            margin: "0 0 10px 0",
          }}
        />

        {/* Categories Buttons */}
        <div
          className="d-flex gap-2"
          style={{
            overflowX: "auto",
            paddingBottom: 5,
            scrollbarWidth: "none",
          }}
        >
          {menus.map((menu) => {
            const isActive = activeMenu === menu.label;

            return (
              <button
                key={menu.id}
                onClick={() => setActiveMenu(menu.label)}
                className="btn"
                style={{
                  whiteSpace: "nowrap",
                  borderRadius: 20,
                  padding: "6px 14px",
                  fontSize: 13,
                  fontWeight: 500,
                  background: isActive ? "#ff3b3b" : "#fff",
                  color: isActive ? "#fff" : "#ff3b3b",
                  border: "1px solid #ff3b3b",
                  boxShadow: isActive
                    ? "0 4px 10px rgba(255,59,59,0.35)"
                    : "none",
                  transition: "all 0.2s ease",
                }}
              >
                {menu.label}
              </button>
            );
          })}
        </div>
      </div>


      {/* ===== PRODUCTS ===== */}
      <div className="container mt-4 pb-5">
        <h5 className="mb-3 fw-bold">Featured Products</h5>

        {loading ? (
          <p className="text-center">Loading...</p>
        ) : filteredProducts.length === 0 ? (
          <p className="text-center text-muted">No products found</p>
        ) : (
          <div className="row g-2 pb-5">
            {filteredProducts.map((p) => {
              const qty = quantities[p.product_id] || 0;
              return (
                <div key={p.product_id} className="col-6 col-md-4 col-lg-3">
                  <div className="card h-100 shadow-sm">
                    <img
                      src={`${ImgUrl}${p.upload_image}`}
                      className="card-img-top"
                      style={{ height: 140, objectFit: "cover" }}
                      alt={p.title}
                      onClick={() => navigate(`/product/${p.product_id}`)}
                    />

                    <div className="card-body p-2">
                      <h6 className="mb-1">{p.title}</h6>
                      <small className="text-muted">{p.vendor_name}</small>

                      <div className="fw-bold mt-1">₹{p.price}</div>

                      {qty === 0 ? (
                        <button
                          className="btn btn-sm btn-outline-danger w-100 mt-2"
                          onClick={() => increaseQty(p.product_id)}
                        >
                          Add
                        </button>
                      ) : (
                        <div className="d-flex justify-content-between align-items-center border rounded mt-2 px-2">
                          <button
                            className="btn btn-sm"
                            onClick={() => decreaseQty(p.product_id)}
                          >
                            −
                          </button>
                          <strong>{qty}</strong>
                          <button
                            className="btn btn-sm"
                            onClick={() => increaseQty(p.product_id)}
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

      <FloatingCartButton />
      <Footer />
    </div>
  );
};

export default Homepage;
