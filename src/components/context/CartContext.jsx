import React, {
  createContext,
  useState,
  useContext,
  useEffect,
} from "react";

const CartContext = createContext();

export const CartProvider = ({ children }) => {
  /* ==========================
     LOAD CART FROM STORAGE
  ========================== */

  useEffect(() => {
  const userId = localStorage.getItem("user_id");

  if (!userId) {
    clearCart();
  }
}, []);


  const [quantities, setQuantities] = useState(() => {
    const stored = localStorage.getItem("cart_quantities");
    return stored ? JSON.parse(stored) : {};
  });

  const [showCartButton, setShowCartButton] = useState(() => {
    const stored = localStorage.getItem("cart_show_btn");
    return stored ? JSON.parse(stored) : false;
  });

  const [isCartButtonSmall, setIsCartButtonSmall] = useState(() => {
    const stored = localStorage.getItem("cart_btn_small");
    return stored ? JSON.parse(stored) : false;
  });

  /* ==========================
     SAVE TO STORAGE
  ========================== */
  useEffect(() => {
    localStorage.setItem(
      "cart_quantities",
      JSON.stringify(quantities)
    );

    const hasItems = Object.keys(quantities).length > 0;
    localStorage.setItem(
      "cart_show_btn",
      JSON.stringify(hasItems)
    );

    if (!hasItems) {
      setIsCartButtonSmall(false);
      localStorage.setItem("cart_btn_small", JSON.stringify(false));
    }
  }, [quantities]);

  useEffect(() => {
    localStorage.setItem(
      "cart_btn_small",
      JSON.stringify(isCartButtonSmall)
    );
  }, [isCartButtonSmall]);

  /* ==========================
     CART ACTIONS
  ========================== */
  const increaseQty = (id) => {
    setQuantities((prev) => {
      const alreadyHadItems = Object.keys(prev).length > 0;

      const updated = {
        ...prev,
        [id]: (prev[id] || 0) + 1,
      };

      // 🔥 Show button + animation ONLY on first item
      if (!alreadyHadItems) {
        setShowCartButton(true);
        setIsCartButtonSmall(false);

        setTimeout(() => {
          setIsCartButtonSmall(true);
        }, 5000);
      }

      return updated;
    });
  };

  const decreaseQty = (id) => {
    setQuantities((prev) => {
      const current = prev[id] || 0;

      if (current > 1) {
        return { ...prev, [id]: current - 1 };
      }

      const updated = { ...prev };
      delete updated[id];

      // 🔥 Hide floating button if cart empty
      if (Object.keys(updated).length === 0) {
        setShowCartButton(false);
        setIsCartButtonSmall(false);
        localStorage.removeItem("cart_btn_small");
      }

      return updated;
    });
  };

  const removeFromCart = (id) => {
    setQuantities((prev) => {
      const updated = { ...prev };
      delete updated[id];

      if (Object.keys(updated).length === 0) {
        setShowCartButton(false);
        setIsCartButtonSmall(false);
        localStorage.removeItem("cart_btn_small");
      }

      return updated;
    });
  };

  const clearCart = () => {
    setQuantities({});
    setShowCartButton(false);
    setIsCartButtonSmall(false);

    localStorage.removeItem("cart_quantities");
    localStorage.removeItem("cart_show_btn");
    localStorage.removeItem("cart_btn_small");
  };

  /* ==========================
     CART COUNT
  ========================== */
  const cartCount = Object.keys(quantities).length;


  return (
    <CartContext.Provider
      value={{
        quantities,
        increaseQty,
        decreaseQty,
        removeFromCart,
        clearCart,
        showCartButton,
        isCartButtonSmall,
        cartCount,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);
