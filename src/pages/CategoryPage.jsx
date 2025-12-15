import React, { useState } from "react";
import "./pagesCss/CategoryPage.css";
import Footer from "../components/Footer";
import { FaHeart, FaSearch, FaArrowLeft } from "react-icons/fa";
import c1 from "../assets/Kokan-Gem-Classic-Cashew-200gm-01.jpg";
import c2 from "../assets/Kokan-Gem-Amboli-pith-200gm-01.jpg";
import c3 from "../assets/papaad.jpeg"
import c4 from "../assets/Kokan-Gem-KAIRI-BLAST-1.jpg";
import c5 from "../assets/Kokan-Gem-Salted-Cashew-200gm-01.jpg"
import c7 from "../assets/Kokam-Amrut-750ml-01.jpg"
import c9 from "../assets//Kokan-Gem-Mango-Coconut-Burfi-01.jpg";
import c10 from "../assets/Kokan-Gem-Jamun-Juice-250-ml-01.jpg";
import c11 from "../assets/Kokan-Gem-Kokum-syrup-1-ltr-01.jpg";
import { IoIosArrowBack } from "react-icons/io";
import ProductCard from "../components/card/ProductCard";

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
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");

  const handleBack = () => {
    setSelectedCategory(null);
  };

  const filteredItems = categories[0].items.filter((item) =>
    item.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div
      className="maindiv"
      style={{
        width: "100%",
        background: "linear-gradient(to top,#87004F, #FFE9E1 90%)",
        // paddingBottom: "40px",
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
            <button className="back-btn3" onClick={() => setShowSearch(false)}>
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
        {/* LEFT SIDE (CATEGORIES) */}
        <div className={`category-page ${selectedCategory ? "narrow" : ""}`}>
          {categories.map((cat, i) => (
            <div key={i} className="category-section">
              <h3 className="section-title">{cat.title}</h3>
              <div
                className={`category-grid ${
                  selectedCategory ? "vertical-layout" : ""
                }`}
              >
                {filteredItems.map((item, j) => (
                  <div
                    key={j}
                    className={`category-card ${
                      selectedCategory ? "small-card" : ""
                    }`}
                    onClick={() => setSelectedCategory(item.name)}
                  >
                    <img src={item.img} alt={item.name} />
                    <p title={item.name}>{item.name}</p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {selectedCategory && (
  <div className="right-panel">
    <div className="panel-header">
      <FaArrowLeft className="back-btn" onClick={handleBack} />
      <h3>{selectedCategory}</h3>
    </div>
    <div className="right-content">
      {/* 🧠 Check if products exist */}
      {filteredItems.length > 0 ? (
        <ProductCard category={selectedCategory} />
      ) : (
        <p className="no-products">Products coming soon!</p>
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
