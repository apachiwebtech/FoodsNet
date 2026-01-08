import React, { useState, useEffect } from "react";
import "./pagesCss/CategoryPage.css";
import Footer from "../components/Footer";
import { FaHeart, FaSearch, FaArrowLeft } from "react-icons/fa";
import { IoIosArrowBack } from "react-icons/io";
import { useCart } from "../components/context/CartContext";
import { useNavigate } from "react-router-dom";
import { BaseUrl } from "../baseURL";

/* STATIC CATEGORIES (UI ONLY) */
import c1 from "../components/assets/Kokan-Gem-Classic-Cashew-200gm-01.jpg";
import c2 from "../components/assets/Kokan-Gem-Amboli-pith-200gm-01.jpg";
import c3 from "../components/assets/papaad.jpeg";
import c4 from "../components/assets/Kokan-Gem-KAIRI-BLAST-1.jpg";
import c5 from "../components/assets/Kokan-Gem-Salted-Cashew-200gm-01.jpg";
import c7 from "../components/assets/Kokam-Amrut-750ml-01.jpg";
import c9 from "../components/assets/Kokan-Gem-Mango-Coconut-Burfi-01.jpg";
import c10 from "../components/assets/Kokan-Gem-Jamun-Juice-250-ml-01.jpg";
import c11 from "../components/assets/Kokan-Gem-Kokum-syrup-1-ltr-01.jpg";

const categories = [
  {
    title: "Popular Categories",
    items: [
      { name: "Cashews", img: c1 },
      { name: "Instant Food Flour", img: c2 },
      { name: "Pappadums / Papad", img: c3 },
      { name: "Pickle / Paste / Chutney", img: c4 },
      { name: "Preserved Fruits", img: c5 },
      { name: "Preserved Fruits Pickles", img: c1 },
      { name: "Ready to Drinks", img: c7 },
      { name: "Rice Crackers / Khichiya / Papadi", img: c1 },
      { name: "Sweets", img: c9 },
      { name: "Syrups and Juices", img: c10 },
      { name: "Syrups in Bulk Packing", img: c11 },
    ],
  },
];

const CategoryPage = () => {
  const [showSearch, setShowSearch] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState(null);

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  const { quantities, increaseQty, decreaseQty } = useCart();
  const navigate = useNavigate();

  /* =======================
     FETCH ALL PRODUCTS
  ======================= */
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await fetch(`${BaseUrl}/backend.php`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ fetchProducts: true }),
        });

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
     CATEGORY SEARCH
  ======================= */
  const filteredCategories = categories[0].items.filter((item) =>
    item.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  /* =======================
     PRODUCT FILTER BY CATEGORY
  ======================= */
  const filteredProducts = selectedCategory
    ? products.filter(
        (p) =>
          p.category &&
          p.category.toLowerCase() === selectedCategory.toLowerCase()
      )
    : [];

  const goToProduct = (product) => {
    navigate(`/productpage/${product.product_id}`, { state: product });
  };

  if (loading) {
    return <p style={{ textAlign: "center" }}>Loading products...</p>;
  }

  return (
    <div
      className="maindiv"
      style={{
        width: "100%",
        background: "linear-gradient(to top,#87004F, #FFE9E1 90%)",
        minHeight: "100vh",
      }}
    >
      {/* HEADER */}
      <div className="header-space">
        {!showSearch ? (
          <>
            <h2 className="page-title">All Categories</h2>
            <div className="header-icons">
              <FaHeart className="icon-btn" size={21} />
              <FaSearch
                className="icon-btn"
                size={21}
                onClick={() => setShowSearch(true)}
              />
            </div>
          </>
        ) : (
          <div className="search-bar4">
            <button
              className="back-btn3"
              onClick={() => {
                setShowSearch(false);
                setSearchTerm("");
              }}
            >
              <IoIosArrowBack />
            </button>
            <FaSearch className="search-icon" />
            <input
              type="text"
              placeholder='Search "Cashews, Sweets, etc."'
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        )}
      </div>

      {/* CONTENT */}
      <div className={`category-layout ${selectedCategory ? "split-view" : ""}`}>
        {/* LEFT SIDE */}
        <div className={`category-page ${selectedCategory ? "narrow" : ""}`}>
          <h3 className="section-title">Popular Categories</h3>

          <div
            className={`category-grid ${
              selectedCategory ? "vertical-layout" : ""
            }`}
          >
            {filteredCategories.map((item, i) => (
              <div
                key={i}
                className={`category-card ${
                  selectedCategory ? "small-card" : ""
                }`}
                onClick={() => setSelectedCategory(item.name)}
              >
                <img src={item.img} alt={item.name} />
                <p>{item.name}</p>
              </div>
            ))}
          </div>
        </div>

        {/* RIGHT SIDE */}
        {selectedCategory && (
          <div className="right-panel">
            <div className="panel-header">
              <FaArrowLeft
                className="back-btn"
                onClick={() => setSelectedCategory(null)}
              />
              <h3>{selectedCategory}</h3>
            </div>

            <div className="right-content">
              {filteredProducts.length === 0 ? (
                <p className="no-products">Products coming soon!</p>
              ) : (
                <div className="productcardList">
                  {filteredProducts.map((product) => {
                    const qty = quantities[product.product_id] || 0;

                    return (
                      <div key={product.product_id} className="cards">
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

                        <div
                          className="pnames"
                          onClick={() => goToProduct(product)}
                        >
                          {product.title}
                        </div>

                        <div className="offer-price">
                          <div className="price">
                            ₹{product.discount_price}
                            <span className="original-price">
                              ₹{product.price}
                            </span>
                          </div>
                          <div className="gram">{product.unit}</div>
                        </div>

                        {qty === 0 ? (
                          <div className="addcart">
                            <button
                              className="addcartbutton"
                              onClick={() =>
                                increaseQty(product.product_id)
                              }
                            >
                              Add +
                            </button>
                          </div>
                        ) : (
                          <div className="addcart quantity-controls">
                            <div
                              className="qty-btn-leftS"
                              onClick={() =>
                                decreaseQty(product.product_id)
                              }
                            >
                              −
                            </div>
                            <span className="qty-value">{qty}</span>
                            <div
                              className="qty-btn-rightS"
                              onClick={() =>
                                increaseQty(product.product_id)
                              }
                            >
                              +
                            </div>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        )}
      </div>

      <Footer />
    </div>
  );
};

export default CategoryPage;
