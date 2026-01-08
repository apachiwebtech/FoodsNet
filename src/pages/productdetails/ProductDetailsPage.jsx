import React, { useState } from "react";
import { useNavigation, useParams, useLocation } from "react-router-dom";
import { FaStar, FaHeart, FaShareAlt, FaArrowLeft } from "react-icons/fa";
import "./ProductDetailsPage.css";
import { useNavigate } from "react-router-dom";
import { IoIosArrowBack } from "react-icons/io";




const ProductDetailsPage = () => {
  const user_id = localStorage.getItem("user_id");
  console.log("User ID:", user_id);
  
  const location = useLocation();
  const productdetail = location.state;
  console.log("Received product details:", productdetail);
    const navigate = useNavigate();
  const [quantity, setQuantity] = useState(1);
  const [added, setAdded] = useState(false);

  const increaseQty = () => setQuantity(quantity + 1);
  const decreaseQty = () => quantity > 1 && setQuantity(quantity - 1);
  const cancelOrder = () => {
    setAdded(false);
    setQuantity(1);
  };

  // if (!product) return <div>Product not found!</div>;

  return (
    <>
    <div className="product-header">
      
        <button className="back-btn-product-detail-page" onClick={() => navigate(-1)}>
                  <IoIosArrowBack />
                </button>
        {/* <div className="header-title">{product.name}</div> */}
        <div onClick={()=> navigate('/cartpage')} className="cart-icon">🛒<span className="cart-count">3</span></div>
      </div>
    <div className="product-detail-container">
      {/* Header */}
      

      {/* Product Image */}
      <div className="product-image-carousel">
        <img
            src={`https://aryafoods.net/aryafoodapp/file.php?file=${productdetail.upload_image}`}
            alt={productdetail.title}
            className="product-image"
          />
      </div>

      {/* Product Info */}
      <div className="card_product_details">
      <div className="product-info">
        <div className="title-like-share">
          <div className="product-name">{productdetail.title}</div>
          <div className="icons">
            <FaHeart className="icon" />
            <FaShareAlt className="icon" />
          </div>
        </div>
        <div className="product-unit">({productdetail.unit} g)</div>
          {/* <span>🔥 {productdetail.kcal} Kcal</span> */}
        {/* <span>⏱ {productdetail.time}</span> */}
        
        <div className="product-price-section">
        <div className="product-original price">₹{productdetail.price}</div>
        <div className="price-quantity">
          <h2>Price: ₹{productdetail.price}</h2>

          {added && (
            <div className="quantity-controls-wrapper">
              <div className="quantity-selector">
                <button onClick={decreaseQty}>−</button>
                <span>{quantity}</span>
                <button onClick={increaseQty}>+</button>
              </div>
              <button className="cancel-order-btn" onClick={cancelOrder}>
                Cancel
              </button>
            </div>
          )}
        </div>
        </div>
        <div className="product-meta">
          
          <span className="rating">Product Rating: <FaStar color="#FFD700" />  {productdetail.rate} (1.7k)</span>
        </div>

        <div className="product-description">
          <h4>About Product</h4>
          <p>{`Experience the goodness of ${productdetail.title}, packed with flavor and freshness. ${productdetail.description}`}</p>
        </div>
      </div>
      </div>

      {/* Sticky Add to Order Button */}
      {!added && (
        <button
          className="add-to-order-btn sticky"
          onClick={() => setAdded(true)}
        >
          Add to Order
        </button>
      )}
    </div>
    </>
  );
};

export default ProductDetailsPage;
