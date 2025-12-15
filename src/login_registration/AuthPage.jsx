// import React, { useState } from "react";
// import "./Authpage.css";
// import Header from "../components/Header"; // optional if you want top header
// import { useNavigate } from "react-router-dom";
// import logo from "../assets/logo.png";
// export default function AuthPage() {
//   const [activeTab, setActiveTab] = useState("login");
//   const navigate = useNavigate();

//   const handleLogin = (e) => {
//     e.preventDefault();
//     // Add authentication logic here
//     navigate("/home");
//   };

//   const handleSignup = (e) => {
//     e.preventDefault();
//     // Add signup logic here
//     navigate("/home");
//   };

//   return (
//     <div className="auth-page">
//       <img src={logo} alt="Logo" className="auth-logo" style={{marginTop: "-300px", width:"40%", height:"auto" }}/>
//       <div className="auth-card">
//         {/* Tabs */}
//         <div className="auth-tabs">
//           <button
//             onClick={() => setActiveTab("login")}
//             className={activeTab === "login" ? "active" : ""}
//           >
//             Login
//           </button>
//           <button
//             onClick={() => setActiveTab("signup")}
//             className={activeTab === "signup" ? "active" : ""}
//           >
//             Signup
//           </button>
//         </div>

//         {/* Form */}
//         {activeTab === "login" ? (
//           <form className="auth-form" onSubmit={handleLogin}>
//             <input type="email" placeholder="Email" required />
//             <input type="password" placeholder="Password" required />
//             <button type="submit" className="btn-login">
//               Login
//             </button>
//             <p className="switch-text">
//               Don't have an account?{" "}
//               <span onClick={() => setActiveTab("signup")}>Sign Up</span>
//             </p>
//           </form>
//         ) : (
//           <form className="auth-form" onSubmit={handleSignup}>
//             <input type="text" placeholder="Full Name" required />
//             <input type="email" placeholder="Email" required />
//             <input type="password" placeholder="Password" required />
//             <button type="submit" className="btn-signup">
//               Signup
//             </button>
//             <p className="switch-text">
//               Already have an account?{" "}
//               <span onClick={() => setActiveTab("login")}>Login</span>
//             </p>
//           </form>
//         )}
//       </div>
//     </div>
//   );
// }


import React, { useState } from "react";
import "./Authpage.css";
import Header from "../components/Header"; // optional if you want top header
import { useNavigate } from "react-router-dom";
import logo from "../assets/logo.png";
import { BaseUrl } from "../baseURL.jsx";
export default function AuthPage() {
  const [activeTab, setActiveTab] = useState("login");
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async(e) => {
    e.preventDefault();

    const email = e.target[0].value;
    const password = e.target[1].value;

    try {
      const response = await fetch(`${BaseUrl}/login.php`, {

        method: "POST",
        headers: {
          "Content-Type": "application/json",
          
        },
       body: JSON.stringify({
       action: "login",
       email,
       password
  }),
        
      });

      const data = await response.json();
      
      if (data.status){
        console.log("Logged in user ID:", data.user_id);
        localStorage.setItem("user_id", data.user_id);
        alert("message: " + data.message);
        navigate("/home");
      }
      else {
        alert("Error: " + data.message);
      }
    } catch (error) {
      console.error("Error:", error);
    alert("Something went wrong!");
    }
  }

  const handleSignup = (e) => {
    e.preventDefault();
    // Add signup logic here
    navigate("/home");
  };

  return (
    <div className="auth-page">
      <img src={logo} alt="Logo" className="auth-logo" style={{marginTop: "-300px", width:"40%", height:"auto" }}/>
      <div className="auth-card">
        {/* Tabs */}
        <div className="auth-tabs">
          <button
            onClick={() => setActiveTab("login")}
            className={activeTab === "login" ? "active" : ""}
          >
            Login
          </button>
          <button
            onClick={() => setActiveTab("signup")}
            className={activeTab === "signup" ? "active" : ""}
          >
            Signup
          </button>
        </div>

        {/* Form */}
        {activeTab === "login" ? (
          <form className="auth-form" onSubmit={handleLogin}>
            <input type="email" placeholder="Email" required value={email} onChange={(e) => setEmail(e.target.value)} />
            <input type="password" placeholder="Password" required value={password} onChange={(e) => setPassword(e.target.value)} />
            <button type="submit" className="btn-login">
              Login
            </button>
            <p className="switch-text">
              Don't have an account?{" "}
              <span onClick={() => setActiveTab("signup")}>Sign Up</span>
            </p>
          </form>
        ) : (
          <form className="auth-form" onSubmit={handleSignup}>
            <input type="text" placeholder="Full Name" required />
            <input type="email" placeholder="Email" required />
            <input type="password" placeholder="Password" required />
            <button type="submit" className="btn-signup">
              Signup
            </button>
            <p className="switch-text">
              Already have an account?{" "}
              <span onClick={() => setActiveTab("login")}>Login</span>
            </p>
          </form>
        )}
      </div>
    </div>
  );
}
