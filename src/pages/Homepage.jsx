import React, { useEffect, useState, useRef } from "react";
import "./pagesCss/Homepage.css";
import "../components/card/ProductCard.css";
import { useNavigate, useLocation } from "react-router-dom";
import Footer from "../components/Footer";
import { useCart } from "../components/context/CartContext";
import { BaseUrl, ImgUrl } from "../baseURL.jsx";
import "./pagesCss/Header.css";
import { FaWallet, FaUser, FaSearch } from "react-icons/fa";
import Slider from "react-slick";
import Profile from "../pages/Profile";
import offer from "../components/assets/images.jpg";
import allImg from "../components/assets/cart.png";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

const Homepage = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");

  const [vendors, setVendors] = useState([]);
  const [selectedVendor, setSelectedVendor] = useState("");

  const [menus, setMenus] = useState([]);
  const [activeMenu, setActiveMenu] = useState("All");

  const [showProfile, setShowProfile] = useState(false);
  const [isClosing, setIsClosing] = useState(false);

  const navigate = useNavigate();
  const location = useLocation();

  const menuRef = useRef(null);
  const indicatorRef = useRef(null);

  const {
    quantities,
    increaseQty,
    decreaseQty,
    showCartButton,
    isCartButtonSmall,
  } = useCart();

  /* =======================
     FRONTEND SEARCH FILTER
  ======================= */
  const filteredProducts = products.filter((product) =>
    product.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  /* =======================
     FETCH PRODUCTS (SINGLE SOURCE)
  ======================= */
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
      if (data.status === "success") {
        setProducts(data.products);
      } else {
        setProducts([]);
      }
    } catch (err) {
      console.error("Error fetching products:", err);
      setProducts([]);
    } finally {
      setLoading(false);
    }
  };

  /* =======================
     INITIAL PRODUCT LOAD
  ======================= */
useEffect(() => {
  if (!menus.length) return;

  const activeCategoryId =
    menus.find((m) => m.label === activeMenu)?.id || "";

  fetchProducts(selectedVendor, activeCategoryId);
}, [activeMenu, selectedVendor, menus]);


  /* =======================
     FETCH VENDORS
  ======================= */
  useEffect(() => {
    const fetchVendors = async () => {
      try {
        const res = await fetch(`${BaseUrl}/backend.php`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ fetchVendors: true }),
        });

        const data = await res.json();
        if (data.status === "success") {
          setVendors(data.vendors);
        }
      } catch (err) {
        console.error("Vendor fetch error:", err);
      }
    };

    fetchVendors();
  }, []);

  /* =======================
     FETCH CATEGORIES
  ======================= */
  // useEffect(() => {
  //   const fetchCategories = async () => {
  //     try {
  //       const res = await fetch(`${BaseUrl}/backend.php`, {
  //         method: "POST",
  //         headers: { "Content-Type": "application/json" },
  //         body: JSON.stringify({ fetchCategories: true }),
  //       });

  //       const data = await res.json();
  //       if (data.status === "success") {
  //         const formattedMenus = [
  //           { id: "", label: "All", img: allImg, size: 40 },
  //           ...data.categories.map((cat) => ({
  //             id: cat.id,
  //             label: cat.category,
  //             img: cat.upload_image
  //               ? `${BaseUrl}/upload/category/${cat.upload_image}`
  //               : allImg,
  //             size: 40,
  //           })),
  //         ];
  //         setMenus(formattedMenus);
  //       }
  //     } catch (err) {
  //       console.error("Category fetch error:", err);
  //     }
  //   };

  //   fetchCategories();
  // }, []);


  useEffect(() => {
  const fetchCategories = async () => {
    try {
      const res = await fetch(`${BaseUrl}/backend.php`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fetchCategories: true,
          vendor_id: selectedVendor || null,
        }),
      });

      const data = await res.json();

      if (data.status === "success") {
        const formattedMenus = [
          {
            id: "",
            label: "All",
          },
          ...data.categories.map((cat) => ({
            id: cat.category_id,
            label: `${cat.category} (${cat.product_count})`,
            rawLabel: cat.category,
          })),
        ];

        setMenus(formattedMenus);
        setActiveMenu("All");
      }
    } catch (err) {
      console.error("Category fetch error:", err);
    }
  };

  fetchCategories();
}, [selectedVendor]);

  /* =======================
     MENU INDICATOR
  ======================= */
  // useEffect(() => {
  //   if (!menuRef.current || !indicatorRef.current) return;

  //   const activeIndex = menus.findIndex((m) => m.label === activeMenu);
  //   const activeItem = menuRef.current.children[activeIndex];

  //   if (activeItem) {
  //     indicatorRef.current.style.width = `${activeItem.offsetWidth}px`;
  //     indicatorRef.current.style.transform = `translateX(${activeItem.offsetLeft}px)`;
  //   }
  // }, [activeMenu, menus]);

  useEffect(() => {
  if (!menus.length) return;

  const activeCategoryId =
    menus.find((m) => m.label === activeMenu)?.id || "";

  fetchProducts(selectedVendor, activeCategoryId);
}, [activeMenu, selectedVendor, menus]);

  /* =======================
     PROFILE AUTO CLOSE
  ======================= */
  useEffect(() => {
    if (showProfile) {
      setIsClosing(true);
      setTimeout(() => {
        setShowProfile(false);
        setIsClosing(false);
      }, 300);
    }
  }, [location]);

  const sliderSettings = {
    dots: true,
    infinite: true,
    speed: 600,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 4000,
    arrows: false,
  };

  const goToProduct = (product) => {
    navigate(`/productpage/${product.product_id}`, { state: product });
  };

  if (loading) return <p style={{ textAlign: "center" }}>Loading products...</p>;

  return (
    <div className="homepage">
      <div className="header1">

        {/* TOP HEADER */}
        <div className="header-top">
          <div className="header-left">
            <select
              value={selectedVendor}
               onChange={(e) => setSelectedVendor(e.target.value)}
              className="form-select"
              style={{ minWidth: "120px" }}
            >
              <option value="">All Vendors</option>
              {vendors.map((v) => (
                <option key={v.id} value={v.id}>
                  {v.company_name}
                </option>
              ))}
            </select>
          </div>

          <div className="header-right">
            <div className="wallet">
              <FaWallet style={{ fontSize: "24px", color: "#333" }} className="wallet-icon" />
              <span>₹0</span>
            </div>
            <button className="user-btn" onClick={() => setShowProfile(true)}>
              <FaUser style={{ fontSize: "24px", color: "#333" }} className="user-icon" />
            </button>
          </div>
        </div>

        {/* SEARCH BAR */}
        <div className="search-bar" style={{ position: "relative" }}>
          <FaSearch style={{ fontSize: "24px", color: "#333" }} className="search-icon" />
          <input
            type="text"
            placeholder="Search products..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          {searchTerm && (
            <span
              onClick={() => setSearchTerm("")}
              style={{
                position: "absolute",
                right: "10px",
                top: "50%",
                transform: "translateY(-50%)",
                cursor: "pointer",
                fontSize: "18px",
                color: "#888",
              }}
            >
              ×
            </span>
          )}
        </div>

        {/* CATEGORY MENU */}
        <div className="menu" ref={menuRef}>
          {menus.map((menu) => (
            <div
              key={menu.id}
              className={`menu-item ${activeMenu === menu.label ? "active" : ""}`}
              onClick={() => {
                setActiveMenu(menu.label);
                // fetchProducts(selectedVendor, menu.id);
              }}
            >
              <p>{menu.label}</p>
            </div>
          ))}
          <div className="menu-indicator" ref={indicatorRef}></div>
        </div>

        {/* OFFER SLIDER */}
        <div className="offer-banner">
          <Slider {...sliderSettings} style={{ width: "90%", marginTop: "20px" }}>
            {[offer, offer, offer].map((img, i) => (
              <div key={i} className="offer-cards">
                <img src={img} alt="offer" />
              </div>
            ))}
          </Slider>
        </div>

        {/* PROFILE DRAWER */}
        {showProfile && (
          <div className="profile-overlay" onClick={() => setShowProfile(false)}>
            <div
              className={`profile-drawer ${isClosing ? "slide-out" : ""}`}
              onClick={(e) => e.stopPropagation()}
            >
              <Profile />
            </div>
          </div>
        )}
      </div>

      {/* BEST SELLERS */}
      <div className="Best-Seller-Section">
        <h2 className="best-seller-title">Best Sellers</h2>

        {filteredProducts.length === 0 ? (
          <div
            style={{
              textAlign: "center",
              padding: "30px 10px",
              fontSize: "16px",
              color: "#ffffffff",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            {/* Empty cart / no products icon */}
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="50"
              height="50"
              fill="#ffffffff"
              viewBox="0 0 24 24"
              style={{ marginBottom: "10px" }}
            >
              <path d="M7 18c-1.104 0-2 .896-2 2s.896 2 2 2 2-.896 2-2-.896-2-2-2zm10 0c-1.104 0-2 .896-2 2s.896 2 2 2 2-.896 2-2-.896-2-2-2zM7.129 16l.879-2h7.764l1.676-4H6.588l.541-2H20V4H6.588l-1.5 5 1.041 3H18.65l-1.519 4H7.129z" />
            </svg>

            No products match your category.
          </div>
        ) : (
          <div className="best-seller-products">
            {filteredProducts.slice(0, 6).map((product) => {
              const qty = quantities[product.product_id] || 0;
              return (
                <div key={product.product_id} className="product-card">
                  <div
                    className="product-image-container"
                    onClick={() => goToProduct(product)}
                  >
                    <img
                      src={`${ImgUrl}${product.upload_image}`}
                      alt={product.title}
                      className="product-image"
                    />
                  </div>

                  {qty === 0 ? (
                    <div className="add-to-carts">
                      <button
                        className="add-to-cart-buttons"
                        onClick={() => increaseQty(product.product_id)}
                      >
                        Add
                      </button>
                    </div>
                  ) : (
                    <div className="add-to-cart quantity-controlss">
                      <div
                        className="qty-btn-left"
                        onClick={() => decreaseQty(product.product_id)}
                      >
                        −
                      </div>
                      <span className="qty-value">{qty}</span>
                      <div
                        className="qty-btn-right"
                        onClick={() => increaseQty(product.product_id)}
                      >
                        +
                      </div>
                    </div>
                  )}

                  <div
                    className="product-offer-price"
                    onClick={() => goToProduct(product)}
                  >
                    <div className="product-price">₹{product.discount_price}</div>
                    <div className="product-original-price">₹{product.price}</div>
                  </div>

                  <div
                    className="product-weight"
                    onClick={() => goToProduct(product)}
                  >
                    ({product.unit})
                  </div>

                  <div
                    className="product-names"
                    onClick={() => goToProduct(product)}
                  >
                    {product.title}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>


      {/* FEATURED PRODUCTS */}
      <h2 style={{ marginLeft: "15px" }}>Featured Products</h2>
      <div className="productcardList">
        {filteredProducts.length === 0 ? (
          <div
            style={{
              textAlign: "center",
              padding: "30px 10px",
              fontSize: "16px",
              color: "#ffffffff",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            {/* Empty cart / no products icon */}
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="50"
              height="50"
              fill="#ffffffff"
              viewBox="0 0 24 24"
              style={{ marginBottom: "10px" }}
            >
              <path d="M7 18c-1.104 0-2 .896-2 2s.896 2 2 2 2-.896 2-2-.896-2-2-2zm10 0c-1.104 0-2 .896-2 2s.896 2 2 2 2-.896 2-2-.896-2-2-2zM7.129 16l.879-2h7.764l1.676-4H6.588l.541-2H20V4H6.588l-1.5 5 1.041 3H18.65l-1.519 4H7.129z" />
            </svg>

            No products match your category.
          </div>
        ) : (
          filteredProducts.map((product) => {
            const qty = quantities[product.product_id] || 0;
            return (
              <div key={product.product_id} className="cards">
                <div
                  className="image-container"
                  onClick={() => goToProduct(product)}
                >
                  <img
                    src={`${ImgUrl}${product.upload_image}`}
                    alt={product.title}
                    className="pImage"
                  />
                </div>

                <div className="pnames" onClick={() => goToProduct(product)}>
                  {product.title}
                </div>

                <div className="offer-price">
                  <div className="price">
                    ₹{product.price}
                  </div>

                </div>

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
          })
        )}
      </div>

      {showCartButton && (
        <div
          onClick={() => navigate("/cartpage")}
          className={`floating-cart-button ${isCartButtonSmall ? "small" : "large"
            }`}
        >
          {isCartButtonSmall ? "🛒" : "View Cart"}
        </div>
      )}

      <Footer />
    </div>
  );
};

export default Homepage;
