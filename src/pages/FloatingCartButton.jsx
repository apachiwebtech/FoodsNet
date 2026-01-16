import React from "react";
import { useNavigate } from "react-router-dom";
import { useCart } from "../components/context/CartContext";

const FloatingCartButton = () => {
  const navigate = useNavigate();
  const { showCartButton, isCartButtonSmall, cartCount } = useCart();

  if (!showCartButton || cartCount === 0) return null;

  return (
    <>
      <style>{`
        .floating-cart {
          position: fixed;
          bottom: 80px;
          left: 50%;
          transform: translateX(-50%);
          background: #006a25;
          color: #fff;
          border-radius: 30px;
          padding: 10px 24px;
          font-weight: 600;
          font-size: 14px;
          cursor: pointer;
          z-index: 999;
          display: flex;
          align-items: center;
          gap: 10px;
          box-shadow: 0 8px 20px rgba(255,59,59,0.45);
          animation: floatY 2.5s ease-in-out infinite;
          transition: all 0.4s ease;
        }

        .floating-cart.small {
          left: auto;
          right: 18px;
          bottom: 70px;
          transform: none;
          width: 54px;
          height: 54px;
          padding: 0;
          border-radius: 50%;
          justify-content: center;
          animation: pulseGlow 1.6s ease-in-out infinite;
        }

        .cart-icon {
          position: relative;
          font-size: 22px;
        }

        .cart-badge {
          position: absolute;
          top: -10px;
          right: -15px;
          background: #006a25;
          color: #fff;
          font-size: 15px;
          font-weight: 700;
          padding: 2px 6px;
          border-radius: 50%;
          line-height: 1;
          box-shadow: 0 2px 6px rgba(0,0,0,0.2);
        }

        @keyframes floatY {
          0%,100% { transform: translateX(-50%) translateY(0); }
          50% { transform: translateX(-50%) translateY(-8px); }
        }

        @keyframes pulseGlow {
          0%,100% { box-shadow: 0 0 10px rgba(255,59,59,0.6); }
          50% { box-shadow: 0 0 22px rgba(255,59,59,0.95); }
        }
      `}</style>

      <div
        className={`floating-cart ${isCartButtonSmall ? "small" : ""}`}
        onClick={() => navigate("/cartpage")}
      >
        {isCartButtonSmall ? (
          <span className="cart-icon">
            <i class="bi bi-cart2"></i>

            
            <span className="cart-badge">{cartCount}</span>
          </span>
        ) : (
          <>
            <span><i class="bi bi-cart2"></i></span>
            <span>View Cart</span>
            <strong>({cartCount})</strong>
          </>
        )}
      </div>
    </>
  );
};

export default FloatingCartButton;
