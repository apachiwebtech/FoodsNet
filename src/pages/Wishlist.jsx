import React, { useState } from "react";
import "./pagesCss/Wishlist.css";
import { FaTrash } from "react-icons/fa";
import { IoIosArrowBack } from "react-icons/io";
import { useNavigate } from "react-router-dom";
import w1 from "../components/assets/Kokan-Gem-Besan-laddu-200-gm-01.jpg";
import Footer from "../components/Footer";
const Wishlist = () => {
  const navigate = useNavigate();

  const [wishlistItems, setWishlistItems] = useState([
    {
      id: 1,
      name: "Wireless Headphones",
      price: "₹2,499",
      image:
        w1,
    },
    {
      id: 2,
      name: "Smart Watch",
      price: "₹3,999",
      image:
        w1,
    },
    {
      id: 3,
      name: "Gaming Mouse",
      price: "₹1,299",
      image:
        w1,
    },
  ]);

  const handleRemove = (id) => {
    setWishlistItems(wishlistItems.filter((item) => item.id !== id));
  };

  return (
    <div className="wishlist-container">
     <div className="wishlist-header">
  <button className="back-btn2" onClick={() => navigate(-1)}>
    <IoIosArrowBack />
  </button>
  <h2 className="wishlist-title">My Wishlist</h2>
</div>

      {/* Empty message */}
      {wishlistItems.length === 0 ? (
    <p className="empty-msg">Your wishlist is empty 😢</p>
  )  : (
        <div className="wishlist-grid">
          {wishlistItems.map((item) => (
            <div key={item.id} className="wishlist-card">
              <div className="wishlist-image">
                <img src={item.image} alt={item.name} />
              </div>
              <div className="wishlist-details">
                <h3>{item.name}</h3>
                <p className="wishlist-price">{item.price}</p>
              </div>
              <div className="wishlist-actions">
                <button
                  className="remove-btn"
                  onClick={() => handleRemove(item.id)}
                  title="Remove from Wishlist"
                >
                  <FaTrash />
                </button>
                <button className="add-cart-btn">Add to Cart</button>
              </div>
            </div>
          ))}
        </div>
      )}
      <Footer />
    </div>
  );
};

export default Wishlist;
