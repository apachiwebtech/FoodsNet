import React, { useState } from "react";
import { IoIosArrowBack } from "react-icons/io";
import { useNavigate } from "react-router-dom";
import "./pagesCss/OrderList.css";

const initialOrders = [
  {
    id: 1,
    time: "Arrived in 19 minutes",
    price: "₹230",
    date: "21 Sep, 12:40 pm",
    status: "Delivered",
    items: [
      "https://i.ibb.co/3Fh9LzH/item1.png",
      "https://i.ibb.co/G9YZR1F/item2.png",
      "https://i.ibb.co/Y7W6jVQ/item3.png",
    ],
  },
  {
    id: 2,
    time: "Arrived in 17 minutes",
    price: "₹229",
    date: "11 Jul, 8:35 am",
    status: "On the way",
    items: [
      "https://i.ibb.co/ZG0VQ0Q/item4.png",
      "https://i.ibb.co/fFtjH2j/item5.png",
      "https://i.ibb.co/5xc1KqX/item6.png",
    ],
  },
  {
    id: 3,
    time: "Arrived in 15 minutes",
    price: "₹172",
    date: "03 Jul, 11:24 pm",
    status: "Packing",
    items: [
      "https://i.ibb.co/nwT2rcW/item7.png",
      "https://i.ibb.co/n8nKk6w/item8.png",
      "https://i.ibb.co/1TxNZ1y/item9.png",
    ],
  },
];

const OrderList = () => {
  const navigate = useNavigate();
  const [orders, setOrders] = useState(initialOrders);

  // Sort orders: Packing -> On the way -> Delivered
  const statusPriority = { Packing: 1, "On the way": 2, Delivered: 3 };
  const sortedOrders = [...orders].sort(
    (a, b) => statusPriority[a.status] - statusPriority[b.status]
  );

  // Delete order handler
  const handleDelete = (id) => {
    const filtered = orders.filter((order) => order.id !== id);
    setOrders(filtered);
  };

  return (
    <div className="orders-page">
      {/* Header */}
      <div className="orders-header">
        <button
          className="back-icon"
          onClick={() => navigate(-1)}
          style={{ display: "flex", justifyContent: "center", alignItems: "center" }}
        >
          <IoIosArrowBack />
        </button>
        <h2 className="orders-title">Your Orders</h2>
      </div>

      <div className="orders-container">
        {sortedOrders.map((order) => (
          <div
            key={order.id}
            className="order-card"
            onClick={() => navigate("/ordersummary")}
          >
            {/* Order Header */}
            <div className="order-header">
              <div className="order-info">
                <p className="order-time" style={{marginBottom:"5px", marginTop: "5px"}}>{order.time}</p>
                <p className="order-sub" style={{marginTop:"5px"}}>
                  {order.price} • {order.date}
                </p>
              </div>

              {/* Status Badge */}
              {order.status === "Delivered" && (
                <span className="status-badge delivered">✔</span>
              )}
              {order.status === "On the way" && (
                <span className="status-badge ontheway">Coming Soon</span>
              )}
              {order.status === "Packing" && (
                <span className="status-badge packing">Packing</span>
              )}
            </div>

            {/* Order Items */}
            <div className="order-items">
              {order.items.map((item, index) => (
                <img key={index} src={item} alt="item" />
              ))}
            </div>

            {/* Action Buttons */}
            <div className="order-actions">
              {order.status === "Packing" && (
                <button
                  className="btn delete-btn1"
                  onClick={(e) => {
                    e.stopPropagation(); // Prevent navigation
                    handleDelete(order.id);
                  }}
                >
                  Delete
                </button>
              )}
              <button className="btn reorder-btn">Reorder</button>
              {order.status !== "Packing" && <button className="btn rate-btn">Rate Order</button>}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default OrderList;
