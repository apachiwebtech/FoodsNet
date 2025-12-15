import React, { useEffect, useState } from "react";
import "./ProductCard.css";
import { useCart } from "../context/CartContext";
import { useNavigate } from "react-router-dom";
import { BaseUrl } from "../../baseURL.jsx";
const ProductCard = ({ category }) => {
  const navigate = useNavigate();

   const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  // const { quantities, increaseQty, decreaseQty } = useCart();

  // Fetch products
  useEffect(() => {
    const fetchProducts = async () => {
      try {
        // Fetch products
const response = await fetch(`${BaseUrl}/products.php`);


         
        const data = await response.json();
        console.log("API RESPONSE:", data);
        if (data.status === "success") {
          setProducts(data.products);
          console.log("API RESPONSE:", data);
        }
      } catch (error) {
        console.error("Error fetching products:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  // Filter products by category
  const filteredProducts = category
    ? products.filter(
        (p) => p.category.toLowerCase() === category.toLowerCase()
      )
    : products;

  // Navigation with full product data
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
    } = useCart();
  return (
    <>
    {loading ? (
      <p style={{ textAlign: "center" }}>Loading products...</p>
    ):(
    <div className="productcardList">
      {filteredProducts.map((product) => {
        const qty = quantities[product.product_id] || 0;
        return (
          <div key={product.product_id} className="cards" 
          onClick={() => navi(product)}
            style={{ cursor: "pointer" }}
            >
            <div className="image-container">
        
              <img 
              src={`https://aryafoods.net/aryafoodapp/file.php?file=${product.upload_image}`}
               alt={product.title} className="pImage" />
            </div>
            <div className="pnames">{product.title}</div>
            <div className="offer-price">
              <div style={{ display: "flex", flexDirection: "column" }}>
                <div
                  style={{
                    marginLeft: "5px",
                    fontSize: "12px",
                    textAlign: "left",
                    fontWeight: "bold",
                    color: "#ff3b3b",
                  }}
                >
                  50% OFF
                </div>
                <div
                  className="price"
                  style={{
                    display: "flex",
                    flexDirection: "row",
                  }}
                >
                  ₹{product.price}
                  <div
                    className="original-price"
                    style={{
                      marginLeft: "5px",
                      textDecoration: "line-through",
                      color: "#888",
                    }}
                  >
                    ₹{product.discount_price}
                  </div>
                </div>
                <div
                  className="gram"
                  style={{
                    fontSize: "11px",
                    color: "#555",
                    textAlign: "left",
                    marginLeft: "2px",
                  }}
                >
                  {product.unit}
                </div>
              </div>
            </div>

            {qty === 0 ? (
  <div className="addcart">
    <button
      className="addcartbutton"
      onClick={(e) => {
        e.stopPropagation();
        increaseQty(product.product_id);
      }}
    >
      Add +
    </button>
  </div>
) : (
  <div className="addcart quantity-controls">
    <div
      className="qty-btn-leftS"
      onClick={(e) => {
        e.stopPropagation();
        decreaseQty(product.product_id);
      }}
    >
      −
    </div>

    <span className="qty-value">{qty}</span>

    <div
      className="qty-btn-rightS"
      onClick={(e) => {
        e.stopPropagation();
        increaseQty(product.product_id);
      }}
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
    </>
  );
};

export default ProductCard;
