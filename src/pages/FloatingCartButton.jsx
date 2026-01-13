import React from "react";
import { useNavigate } from "react-router-dom";
import { useCart } from "../components/context/CartContext";


const FloatingCartButton = () => {
  const navigate = useNavigate();
  const { showCartButton, isCartButtonSmall, cartCount } = useCart();

  if (!showCartButton) return null;

  return (
    <div
      onClick={() => navigate("/cartpage")}
      className={`floating-cart-button ${
        isCartButtonSmall ? "small" : "large"
      }`}
    >
      {isCartButtonSmall ? (
        <span className="cart-icon">
          🛒
          <span className="cart-badge">{cartCount}</span>
        </span>
      ) : (
        <span>
          View Cart ({cartCount})
        </span>
      )}
    </div>
  );
};

export default FloatingCartButton;
