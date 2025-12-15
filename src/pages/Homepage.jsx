import React, { useEffect, useState } from "react";
import "./pagesCss/Homepage.css";
import { useLocation } from "react-router-dom";
import Header2 from "../components/Header2";
import Footer from "../components/Footer";
import { useCart } from "../components/context/CartContext";
import ProductCard from "../components/card/ProductCard";
import { data, useNavigate } from "react-router-dom";
import { BaseUrl } from "../baseURL.jsx";
const Homepage = () => {
  const location = useLocation();  
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();
  
   // ----------------------------
  // FETCH POPULAR PRODUCTS
  // ----------------------------
  useEffect(() => {
    const fetchProducts = async () => {
      try{
        const response = await fetch(`${BaseUrl}/products.php`);
        const data = await response.json();

        if (data.status === "success") {
          setProducts(data.products);
          console.log("API RESPONSE:", data);

        }

      } catch (error) {
        console.error("Error fetching products:", error);
      } finally {
        setLoading(false);
      }
    }
    fetchProducts();
  }, []);

   const navi = (product) => {
    const productdetail = {
      product_id: product.product_id,
      title: product.title,
      price: product.price,
      discount_price: product.discount_price,
      unit: product.unit,
      upload_image: product.upload_image,
      rate: product.rate,
      description: product.description,
      
    }
    navigate(`/productpage/${product.product_id}`, {
      state: productdetail, // Send full product object
    });
  };
  const {
    quantities,
    increaseQty,
    decreaseQty,
    showCartButton,
    isCartButtonSmall,
  } = useCart();

  
  return (
    <div className="homepage">
      <Header2 />
      <div className="Best-Seller-Section">
        <h2 className="best-seller-title">Best Sellers</h2>
        {loading ? (
          <p style={{ textAlign: "center" }}>Loading products...</p>
        ):(
        <div className="best-seller-products">
  {products.slice(0,6).map((product) => {
    const qty = quantities[product.product_id] || 0;

    return (
      <div key={product.product_id} className="product-card" 
      
      >
        
        <div className="product-image-container" onClick={() => navi(product)}>
          <img
            src={`https://aryafoods.net/aryafoodapp/file.php?file=${product.upload_image}`}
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

        <div className="product-offer-price" onClick={() => navi(product)}>
          <div className="product-price">₹{product.price}</div>
          <div className="product-original-price">
            ₹{product.discount_price}
          </div>
        </div>

        <div className="product-weight" onClick={() => navi(product)}>({product.unit})</div>

        <div className="product-names" onClick={() => navi(product)}>{product.title}</div>
      </div>
    );
  })}
</div>

        )}
      </div>

      <h2>Featured Products</h2>
      <ProductCard />

      {showCartButton && (
        <div
          className={`floating-cart-button ${
            isCartButtonSmall ? "small" : "large"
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
