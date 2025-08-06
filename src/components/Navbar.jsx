import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const Navbar = ({ user }) => {
  const { logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await logout();
    navigate("/login");
  };

  return (
    <nav className="bg-blue-600 text-white px-6 py-4 flex justify-between items-center shadow-md">
      <div className="flex gap-6 font-semibold">
        <Link to="/" className="hover:text-gray-200 transition">
          Home
        </Link>
        <Link to="/about" className="hover:text-gray-200 transition">
          About
        </Link>
        <Link to="/services" className="hover:text-gray-200 transition">
          Services
        </Link>
        <Link to="/contact" className="hover:text-gray-200 transition">
          Contact
        </Link>
        {user && (
          <Link to="/profile" className="hover:text-gray-200 transition">
            Profile
          </Link>
        )}
        <Link to="/service-search" className="font-semibold hover:underline">
          Find Services
        </Link>
      </div>
      <div className="flex gap-4 items-center">
        {user ? (
          <>
            <span className="text-sm">
              Welcome, {user.displayName || user.email.split("@")[0]}
            </span>
            <button
              onClick={handleLogout}
              className="bg-red-500 px-3 py-1 rounded hover:bg-red-600 transition"
            >
              Logout
            </button>
          </>
        ) : (
          <>
            <Link
              to="/login"
              className="bg-green-500 px-3 py-1 rounded hover:bg-green-600 transition"
            >
              Login
            </Link>
            <Link
              to="/signup"
              className="bg-gray-500 px-3 py-1 rounded hover:bg-gray-600 transition"
            >
              Signup
            </Link>
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;


// import React, { useState } from "react";
// import { Link } from "react-router-dom";
// import { FaBell } from "react-icons/fa";

// const Navbar = ({ user }) => {
//   const [notification, setNotification] = useState(false);

//   // Simulate booking confirmation (you will set this true when booking happens)
//   const handleBookingNotification = () => {
//     setNotification(true);
//   };

//   const handleClearNotification = () => {
//     setNotification(false);
//   };

//   return (
//     <nav className="bg-[#1A2A80] text-white p-4 shadow-md">
//       <div className="max-w-6xl mx-auto flex justify-between items-center">
//         <h1 className="text-xl font-bold">Hyperlocal Service Connect</h1>
//         <ul className="flex items-center space-x-6">
//           <li><Link to="/" className="hover:text-yellow-300">Home</Link></li>
//           <li><Link to="/about" className="hover:text-yellow-300">About</Link></li>
//           <li><Link to="/services" className="hover:text-yellow-300">Services</Link></li>
//           <li><Link to="/contact" className="hover:text-yellow-300">Contact</Link></li>

//           {user && (
//             <li className="relative cursor-pointer" onClick={handleClearNotification}>
//               <FaBell size={22} />
//               {notification && (
//                 <span className="absolute top-0 right-0 h-2 w-2 bg-red-500 rounded-full"></span>
//               )}
//             </li>
//           )}

//           {user ? (
//             <li><Link to="/profile" className="hover:text-yellow-300">Profile</Link></li>
//           ) : (
//             <li><Link to="/login" className="hover:text-yellow-300">Login</Link></li>
//           )}
//         </ul>
//       </div>
//     </nav>
//   );
// };

// export default Navbar;
