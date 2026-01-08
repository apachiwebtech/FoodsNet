import React, { useState } from "react";
import { FaArrowLeft, FaHeart, FaTrash } from "react-icons/fa";
import "./pagesCss/Cartpage.css";
import { useNavigate } from "react-router-dom";
import f1 from "../components/assets/Kokan-Gem-Amboli-pith-200gm-01.jpg"
import f2 from "../components/assets/Kokan-Gem-Cashew-bar-12gm-x-10-01.jpg"
import { IoIosArrowBack } from "react-icons/io";

const Cartpage = () => {

  const navigate = useNavigate();
  // Example state (you can fetch from API / props)
  const [cartItems, setCartItems] = useState([
    {
      id: 1,
      name: "Coconut Laddu | Ladoo | Sweets by GO DESi",
      price: 163,
      oldPrice: 250,
      quantity: 1,
      weight: "1 pack (250 g)",
      img: f1, // product image
    },
  ]);

  const handleRemove = (id) => {
    setCartItems(cartItems.filter((item) => item.id !== id));
  };

  return (
    <div className="cart-page">
      {/* Header */}
      <div className="cart-header" style={{paddingLeft: "15px",paddingRight:"10px", paddingTop: "10px"}}>
<button className="back-btn2" onClick={() => navigate(-1)} >
          <IoIosArrowBack />
        </button>
        <h2 className="cart-title">Your Shopping Cart</h2>
        <button className="icon-btn" onClick={() => navigate('/wishlist')}>
          <FaHeart style={{ color: "#fff", fontSize: 25, paddingRight: "3px"}} />
        </button>
      </div>

      {cartItems.length === 0 ? (
        // Empty Cart State
        <div className="empty-cart-box">
          <p className="empty-text">Your cart is empty</p>
          <button className="browse-btn">Browse Products</button>
        </div>
      ) : (
        // Cart with Items
        <div className="cart-container">
          {/* Delivery Info */}
          {/* <div className="delivery-box">
            <p>🚚 Delivery in 6 mins</p>
            <div className="offer-box">
              <span>Get Daily for 15 days</span>
              <button className="add-btn">Add</button>
            </div>
          </div> */}

          {/* Cart Items */}
          <div className="cart-items">
            {cartItems.map((item) => (
              <div key={item.id} className="cart-item">
                <img src={item.img} alt={item.name} className="cart-img" />
                <div className="cart-info">
                  <h4>{item.name}</h4>
                  <p>{item.weight}</p>
                  <div className="cart-price">
                    <span className="new-price">₹{item.price}</span>
                    <span className="old-price">₹{item.oldPrice}</span>
                  </div>
                  <div className="quantity-control">
                    <button>-</button>
                    <span>{item.quantity}</span>
                    <button>+</button>
                  </div>
                </div>
                <button
                  className="remove-btn"
                  onClick={() => handleRemove(item.id)}
                >
                  <FaTrash />
                </button>
              </div>
            ))}
            <button className="add-more-btn" onClick={()=> navigate('/home')}>+ Add more items</button>
          </div>

          {/* Suggestions Section */}
          <div className="suggestions">
  <h3>You might also like ❤️</h3>
  <div className="suggestion-items">
    <div className="suggestion-card">
      <div className="img-wrapper">
        <img src={f1} alt="product" />
        <button className="wishlist-btns">
          <FaHeart />
        </button>
      </div>
      <p>Amul Malai Peda</p>
      <p>₹117</p>
      <button className="add-btn">+</button>
    </div>

    <div className="suggestion-card">
      <div className="img-wrapper">
        <img src={f2} alt="product" />
        <button className="wishlist-btns">
          <FaHeart />
        </button>
      </div>
      <p>Daadi’s Doodh</p>
      <p>₹143</p>
      <button className="add-btn">+</button>
    </div>
  </div>

  {/* ✅ See All Products Button */}
  <button className="see-all-btn">See all products &gt;</button>
</div>

          {/* ✅ Bill Summary Section */}
<div className="bill-summary">
  <div className="bill-header">
    <h3>Bill summary</h3>
    <div className="bill-amount">
      <span className="final-price">₹171.39</span>
      <span className="saved">₹130 Saved</span>
    </div>
  </div>
  <p className="bill-subtext">Incl. all taxes & charges</p>

  <div className="bill-details">
    <div className="bill-row">
      <span>Item Total</span>
      <span>₹163</span>
    </div>
    <div className="bill-row">
      <span>Handling Charge</span>
      <span>₹7.99</span>
    </div>
    <div className="bill-row">
      <span>Delivery Fee</span>
      <span>₹30</span>
    </div>
    <div className="bill-row">
      <span>GST on Fees</span>
      <span>₹0.40</span>
    </div>
  </div>

  <div className="bill-total">
    <span>To Pay</span>
    <span className="to-pay">₹171.39</span>
  </div>

  <div className="bill-savings">
    <p>Total Savings</p>
    <span>₹130 (Including ₹30 on delivery fee)</span>
  </div>
</div>

{/* ✅ Extra Info Section */}
<div className="extra-info">
  <div className="extra-row">🚴 Delivery Partner Tip</div>
  <div className="extra-row">📦 Delivery Instructions</div>
  <div className="extra-row">🛡 Delivery Partner’s Safety</div>
</div>

          {/* Footer */}
          <div className="cart-footer">
            <label>
              <input type="checkbox" /> Apply ₹25 Free Cash
            </label>
            <button className="proceed-btn">Add Address to Proceed</button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Cartpage;
