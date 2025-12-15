import React, { use, useEffect } from "react";
import { FaShoppingBasket, FaWallet, FaQuestionCircle, FaChevronRight, FaBook, FaHeart, FaGift, FaFileInvoice, FaBackward, FaArrowCircleLeft, FaArrowLeft, FaShareAlt, FaInfoCircle, FaLock, FaBell, FaSignOutAlt } from "react-icons/fa";
import "./pagesCss/Profile.css";
import { useNavigate } from 'react-router-dom';
import { IoIosArrowBack } from "react-icons/io";
import { BaseUrl } from "../baseURL.jsx";
const Profile = ({ onBack}) => {
  const navigate = useNavigate();
  const [user, setUser] = React.useState(null);
  // get user_id from localStorage
const user_id = localStorage.getItem("user_id");
  console.log("User ID:", user_id);
  useEffect(() => {
  console.log("Profile mounted with userId:", user_id);

  fetch(`${BaseUrl}/login.php`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
       
    },
    body: JSON.stringify({
    action: "profile",
    user_id: localStorage.getItem("user_id")
  }),
  })
  .then(res => res.json())
  .then(data => {
    console.log("Fetched user data:", data);

    if (data.status) {
      setUser(data.user);  // save data in state
      localStorage.setItem("user_data", JSON.stringify(data.user)); // store user data in localStorage
    }
  })
  .catch(err => console.error(err));
}, [user_id]);


const handleLogout = () => {
    localStorage.removeItem("user_id");   // remove user id
    localStorage.removeItem("user_data");
    alert("Logged out successfully!");
    navigate("/");                   // redirect to login page
  };
  return (
     <div className="account-page">
      {/* Profile Section */}
      <div className="account-top">
        <button className="back-btn" style={{display: "flex", justifyContent: "center ", alignItems: "center"}}>
          <IoIosArrowBack onClick={onBack} />
        </button>
        <div className="profile-wrapper">
          <div className="profile-circle">👤</div>
          <h3 className="account-title">{user ? `${user.firstname} ${user.lastname}` : "Loading..."}</h3>
          <p className="account-number">{user ? user.mobile : "Loading..."}</p>
        </div>
      </div>

      {/* Top Actions */}
      <div className="account-actions">
        <div className="action-card" onClick={()=> navigate('/orderlist')}>
          <FaShoppingBasket size={22} />
          <p>Your orders</p>
        </div>
        <div className="action-card">
          <FaWallet size={22} />
          <p> Money</p>
        </div>
        <div className="action-card">
          <FaQuestionCircle size={22} />
          <p>Need help?</p>
        </div>
      </div>

      

      {/* Info List */}
      <div className="account-info">
        <h4>Your information</h4>

        <div className="info-item" onClick={()=> navigate('/myaddresses')}>
          <FaBook color="#87004f9c"/> <span>Address book</span> <FaChevronRight />
        </div>
        <div className="info-item"  onClick={()=> navigate('/cartpage')}>
          <FaBook color="#87004f9c"/> <span>Your Shopping Cart</span> <FaChevronRight />
        </div>
        <div className="info-item" onClick={()=> navigate('/wishlist')}>
          <FaHeart color="#87004f9c" /> <span>Your wishlist</span> <FaChevronRight />
        </div>
        <div className="info-item">
          <FaFileInvoice color="#87004f9c"/> <span>GST details</span> <FaChevronRight />
        </div>
        <div className="info-item">
          <FaGift color="#87004f9c"/> <span>E-gift cards</span> <FaChevronRight />
        </div>
        <div className="info-item">
          <FaBook color="#87004f9c"/> <span>Your prescriptions</span> <FaChevronRight />
        </div>
      </div>

      {/* Other Information */}
      <div className="account-info">
        <h4>Other Information</h4>

        <div className="info-item">
          <FaShareAlt color="#87004f9c"/> <span>Share the app</span> <FaChevronRight/>
        </div>
        <div className="info-item">
          <FaInfoCircle color="#87004f9c"/> <span>About us</span> <FaChevronRight />
        </div>
        <div className="info-item">
          <FaLock color="#87004f9c"/> <span>Account Privacy</span> <FaChevronRight />
        </div>
        <div className="info-item">
          <FaBell color="#87004f9c"/> <span>Notification preference</span> <FaChevronRight />
        </div>
        <div className="info-item" onClick={handleLogout}>
          <FaSignOutAlt color="#87004f9c"/> <span>Log Out</span> <FaChevronRight />
        </div>
      </div>
    </div>
  );
};

export default Profile;
