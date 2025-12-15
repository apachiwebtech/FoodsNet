import React, { createContext, useState, useContext } from "react";

const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [quantities, setQuantities] = useState({});
  const [showCartButton, setShowCartButton] = useState(false);
  const [isCartButtonSmall, setIsCartButtonSmall] = useState(false);

  const increaseQty = (id) => {
    setQuantities((prev) => {
      const alreadyHadItems = Object.keys(prev).length > 0; // 👈 Check if cart already had products
      const newQuantities = {
        ...prev,
        [id]: (prev[id] || 0) + 1,
      };

      // 👇 Only show + animate when FIRST product is added
      if (!alreadyHadItems) {
        setShowCartButton(true);
        setIsCartButtonSmall(false);

        setTimeout(() => {
          setIsCartButtonSmall(true);
        }, 5000);
      }

      return newQuantities;
    });
  };

  const decreaseQty = (id) => {
    setQuantities((prev) => {
      const current = prev[id] || 0;
      if (current > 1) {
        return { ...prev, [id]: current - 1 };
      } else {
        const updated = { ...prev };
        delete updated[id];

        // 👇 Hide the floating cart button if all products removed
        if (Object.keys(updated).length === 0) {
          setShowCartButton(false);
          setIsCartButtonSmall(false);
        }

        return updated;
      }
    });
  };

  return (
    <CartContext.Provider
      value={{
        quantities,
        increaseQty,
        decreaseQty,
        showCartButton,
        isCartButtonSmall,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);
