// import React, { useState, useEffect, useRef } from "react";
// import shamsiLogo from "../assets/images.jpg";
// import "./AdminLogin.css";

// const AdminLogin = ({ onLogin }) => {
//   const [password, setPassword] = useState("");
//   const [error, setError] = useState("");
//   const [loading, setLoading] = useState(false);
//   const [showPassword, setShowPassword] = useState(false);
//   const [showHint, setShowHint] = useState(true);
//   const inputRef = useRef(null);

//   useEffect(() => {
//     // Auto focus on input
//     inputRef.current?.focus();
    
//     // Hide hint after 5 seconds
//     const hintTimer = setTimeout(() => {
//       setShowHint(false);
//     }, 5000);

//     return () => clearTimeout(hintTimer);
//   }, []);

//   const handleSubmit = async (e) => {
//     e?.preventDefault();
    
//     if (!password.trim()) {
//       setError("Please enter admin password");
//       inputRef.current?.focus();
//       return;
//     }

//     setLoading(true);
//     setError("");

//     // Simulate API call
//     await new Promise((res) => setTimeout(res, 700));

//     if (password === "admin@123") {
//       localStorage.setItem("adminAuth", "true");
//       onLogin();
//     } else {
//       setError("Invalid password. Access denied.");
//       setPassword("");
//       inputRef.current?.focus();
//     }

//     setLoading(false);
//   };

//   // Handle keyboard shortcuts
//   const handleKeyDown = (e) => {
//     // Enter key to submit
//     if (e.key === "Enter" && !loading) {
//       handleSubmit();
//     }
    
//     // Escape key to clear
//     if (e.key === "Escape") {
//       setPassword("");
//       setError("");
//     }
    
//     // Ctrl+H to toggle password visibility
//     if (e.ctrlKey && e.key === "h") {
//       e.preventDefault();
//       setShowHint(!showHint);
//     }
//   };

//   return (
//     <div className="admin-page">
//       <div className="admin-card">
//         <img src={shamsiLogo} alt="Institute Logo" className="admin-logo" />

//         <h2 className="admin-title">Shamsi Institute</h2>
//         <p className="admin-subtitle">Admin Control Panel</p>

//         {error && <div className="admin-error">{error}</div>}

//         <form onSubmit={handleSubmit}>
//           <div className="password-container">
//             <input
//               ref={inputRef}
//               type={showPassword ? "text" : "password"}
//               placeholder="Enter Admin Password"
//               value={password}
//               onChange={(e) => setPassword(e.target.value)}
//               onKeyDown={handleKeyDown}
//               className="admin-input"
//               autoFocus
//               disabled={loading}
//             />
//             <button
//               type="button"
//               className="password-toggle"
//               onClick={() => setShowPassword(!showPassword)}
//               tabIndex={-1}
//             >
//               {showPassword ? "🙈" : "👁️"}
//             </button>
//           </div>

//           {showHint && (
//             <p className="admin-hint">
//               Hint: Password is "admin@123" • Press Enter to login
//             </p>
//           )}

//           <button
//             type="submit"
//             className="admin-button"
//             disabled={loading || !password.trim()}
//           >
//             {loading ? "Verifying..." : "Login as Admin"}
//           </button>
//         </form>

//         <div className="admin-footer">
//           🔒 Authorized Access Only • Press ESC to clear
//         </div>
//       </div>
//     </div>
//   );
// };

//  export default AdminLogin;