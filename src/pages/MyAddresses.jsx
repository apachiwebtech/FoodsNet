import React, { useEffect, useState } from "react";
import "./pagesCss/MyAddresses.css";
import { FaHome, FaTrash, FaCheckCircle } from "react-icons/fa";
import { IoIosArrowBack } from "react-icons/io";
import { FiShare2 } from "react-icons/fi";
import { data, useNavigate } from "react-router-dom";
import { BaseUrl } from "../baseURL.jsx";
const MyAddresses = () => {
  
const user_id = localStorage.getItem("user_id");
const [showForm, setShowForm] = useState(false);
const [selectedAddress, setSelectedAddress] = useState(null); // 🟢 Track selected delivery address
  const [newAddress, setNewAddress] = useState({
  label: "",
  details: "",
  city: "",
  pincode: "",
  state: "",
  phone: "",
});
  const [addresses, setAddresses] = useState([]);

useEffect(() => {
  console.log("MyAddresses mounted with userId:", user_id);

  fetch(`${BaseUrl}/login.php?action=user_address`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      user_id: localStorage.getItem("user_id"),
    }),
  })
    .then(async (res) => {
      const text = await res.text(); // get raw text
      // split by closing curly brace followed by opening curly brace
      const parts = text.split(/}\s*{/);
      let jsonText;

      if (parts.length > 1) {
        // reconstruct the second JSON object (the one with addresses)
        jsonText = "{" + parts[1];
      } else {
        jsonText = text;
      }

      try {
        return JSON.parse(jsonText);
      } catch (err) {
        console.error("JSON parse error:", err, jsonText);
        return { status: false, address_detail: [] };
      }
    })
    .then((data) => {
      console.log("Fetched user address data:", data);
      if (data.status) {
        setAddresses(data.address_detail);
      }
    })
    .catch((err) => console.error(err));
}, [user_id]);




  const navigate = useNavigate();

  // 🗑 Delete address
  const handleDelete = (id) => {
  const updatedAddresses = addresses.filter(
    (addr) => addr.user_address_id !== id
  );
  setAddresses(updatedAddresses);
};


  // ➕ Add new address
  const handleAddAddress = (e) => {
    e.preventDefault();
    if (!newAddress.label || !newAddress.details || !newAddress.phone) {
      alert("Please fill all fields!");
      return;
    }

    const newEntry = { id: Date.now(), ...newAddress };
    setAddresses([...addresses, newEntry]);
    setNewAddress({ label: "", details: "", phone: "" });
    setShowForm(false);
  };

  // ✅ Select address for delivery
 const handleSelect = (id) => {
  setSelectedAddress(id);
};


  return (
    <div className="address-container">
      {/* Header */}
      <div className="address-header">
        <button className="back-btn2" onClick={() => navigate(-1)}>
          <IoIosArrowBack />
        </button>
        <h2>My Addresses</h2>
      </div>

      {/* Add Address */}
      <div className="add-address-section">
        <button
          className="add-address-btn"
          onClick={() => setShowForm(!showForm)}
        >
          {showForm ? "Cancel" : "Add New Address"}
        </button>
      </div>

      {/* Address Form */}
      {showForm && (
        <form className="new-address-form" onSubmit={handleAddAddress}>
          <input
            type="text"
            placeholder="Label (e.g., Home, Office)"
            value={newAddress.label}
            onChange={(e) =>
              setNewAddress({ ...newAddress, label: e.target.value })
            }
          />
          <textarea
            placeholder="Full Address"
            rows="3"
            value={newAddress.details}
            onChange={(e) =>
              setNewAddress({ ...newAddress, details: e.target.value })
            }
          />
          <input
  type="text"
  placeholder="City"
  value={newAddress.city}
  onChange={(e) =>
    setNewAddress({ ...newAddress, city: e.target.value })
  }
/>

<input
  type="text"
  placeholder="Pincode"
  value={newAddress.pincode}
  onChange={(e) =>
    setNewAddress({ ...newAddress, pincode: e.target.value })
  }
/>

<input
  type="text"
  placeholder="State"
  value={newAddress.state}
  onChange={(e) =>
    setNewAddress({ ...newAddress, state: e.target.value })
  }
/>

          <input
            type="text"
            placeholder="Phone Number"
            value={newAddress.phone}
            onChange={(e) =>
              setNewAddress({ ...newAddress, phone: e.target.value })
            }
          />
          <button type="submit" className="save-address-btn">
            Save Address
          </button>
        </form>
      )}

      {/* Saved Addresses */}
      <h4 className="saved-title">Saved Addresses</h4>

      {addresses.map((addr, index) => (
        <div
          key={addr.user_address_id}
          className={`address-card ${
            selectedAddress === addr.user_address_id ? "selected" : ""
          }`}
        >
          <div className="address-top">
            <div
              style={{
                display: "flex",
                flexDirection: "row",
                alignItems: "center",
                marginTop: "-10px",
                gap: "15px",
              }}
            >
              <FaHome className="address-icon" />
              <h3>{addr.label}</h3>
            </div>
            {selectedAddress === addr.user_address_id ? (
              <FaCheckCircle className="selected-check" />
            ) : (
              <FaTrash
                className="delete-icon"
                onClick={() => handleDelete(addr.user_address_id)}
                title="Delete Address"
              />
            )}
          </div>

          <p className="address-details">{addr.address} {addr.city} {addr.state} {addr.pincode}</p>
          <p className="address-phone">📞 {addr.mobile}</p>

          <button
            className={`use-address-btn ${
              selectedAddress === addr.user_address_id ? "active" : ""
            }`}
            onClick={() => handleSelect(addr.user_address_id)}
          >
            {selectedAddress === addr.user_address_id
              ? "✅ Selected for Delivery"
              : "Use This Address"}
          </button>

          {index === 0 && (
            <div className="share-section">
              <p>Share this address with family & friends</p>
              <FiShare2 className="share-icon" />
            </div>
          )}
        </div>
      ))}
    </div>
  );
};

export default MyAddresses;
