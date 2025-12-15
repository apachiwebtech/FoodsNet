import React from "react";
import "./pagesCss/OrderSummary.css";
import { IoIosArrowBack } from "react-icons/io";
import { FaRemoveFormat } from "react-icons/fa";
import { FaTrash } from "react-icons/fa6";
import { useNavigate } from "react-router-dom";

const OrderSummary = () => {
  const navigate = useNavigate();
  return (
    <div className="order-summary-page">
      {/* Header */}
      <div className="headers">
        <button
                  className="back-icon"
                  onClick={() => navigate(-1)}
                  style={{ display: "flex", justifyContent: "center", alignItems: "center" }}
                >
                  <IoIosArrowBack />
                </button>
        <h2 style={{color: "#4e4e4e "}}>Order summary</h2>
        <span className="delete" style={{paddingRight:"5px"}}><FaTrash/></span>
      </div>

      <p className="arrived">Arrived at 12:59 pm</p>
      <p className="download">
        <a href="/">Download Invoice ⬇</a>
      </p>

      {/* Items List */}
      <div className="items-list" >
        <h3>3 items in this order</h3>

        <div className="item-card">
          <img src="https://i.ibb.co/3Fh9LzH/item1.png" alt="item" />
          <div className="item-info">
            <p className="item-name">
              Sunfeast Yipee 100% Suji Masala Instant Pasta Treat
            </p>
            <p className="item-qty">70 g x 1</p>
          </div>
          <p className="item-price">₹35</p>
        </div>

        <div className="item-card">
          <img src="https://i.ibb.co/G9YZR1F/item2.png" alt="item" />
          <div className="item-info">
            <p className="item-name">Hide & Seek Milano Biscuit</p>
            <p className="item-qty">100 g x 1</p>
          </div>
          <div className="price-box">
            <span className="old-price">₹75</span>
            <span className="item-price">₹51</span>
          </div>
        </div>

        <div className="item-card">
          <img src="https://i.ibb.co/Y7W6jVQ/item3.png" alt="item" />
          <div className="item-info">
            <p className="item-name">
              Maggi 2-Minute Special Masala Instant Noodles
            </p>
            <p className="item-qty">4 x 70 g x 1</p>
          </div>
          <p className="item-price">₹100</p>
        </div>
      </div>

      {/* Feedback */}
      <div className="feedback">
        <span>⭐ How were your ordered items?</span>
        <button className="rate-btn">Rate now</button>
      </div>

      {/* Bill Details */}
      <div className="bill">
        <h3>Bill details</h3>
        <div className="bill-row">
          <span>MRP</span>
          <span>₹210</span>
        </div>
        <div className="bill-row">
          <span className="discount">Product discount</span>
          <span className="discount">-₹24</span>
        </div>
        <div className="bill-row">
          <span>Item total</span>
          <span>₹186</span>
        </div>
        <div className="bill-row">
          <span>Handling charge</span>
          <span>+₹4</span>
        </div>
        <div className="bill-row">
          <span>Delivery charges</span>
          <span>+₹40</span>
        </div>
        <div className="bill-row total">
          <span>Bill total</span>
          <span>₹230</span>
        </div>
      </div>

      {/* Order Details */}
      <div className="order-details">
        <h3>Order details</h3>
        <div className="detail-row">
          <span className="label">Order id</span>
          <span className="value">
            ORD21885548406 <span className="copy">📋</span>
          </span>
        </div>
        <div className="detail-row">
          <span className="label">Payment</span>
          <span className="value">Paid Online</span>
        </div>
        <div className="detail-row">
          <span className="label">Deliver to</span>
          <span className="value">
            Abhishek, D-315 3rd floor morwala complex Majas Wadi, Jog
          </span>
        </div>
        <div className="detail-row">
          <span className="label">Order placed</span>
          <span className="value">
            Sun, 21 Sep’25, 12:40 PM
          </span>
        </div>
      </div>
    </div>
  );
};

export default OrderSummary;
