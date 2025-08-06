// import "./App.css";
// import React, { useEffect, useState } from "react";
// import { Routes, Route } from "react-router-dom";
// import Home from "./pages/Home";
// import About from "./pages/About";
// import BookService from "./pages/BookService";
// import Contact from "./pages/Contact";
// import Login from "./pages/Login";
// import ProvideDetails from "./pages/ProviderDetails";
// import SelectWorker from "./pages/SelectWorker";
// import ServiceDetails from "./pages/ServiceDetails";
// import Services from "./pages/Services";
// import Signup from "./pages/Signup";
// import ViewRequests from "./pages/ViewRequests";
// import WorkerLogin from "./pages/WorkerLogin";
// import Navbar from "./components/Navbar";
// import Footer from "./components/Footer";
// import ProtectedRoute from "./components/ProtectedRoute";
// import RedirectIfAuth from "./components/RedirectIfAuth";
// import ProfilePage from "./pages/ProfilePage";
// import { onAuthStateChanged } from "firebase/auth";
// import { auth } from "./firebaseConfig";
// import ServiceSearch from "./components/ServiceSearch";

// // Toastify import
// import { ToastContainer } from "react-toastify";
// import "react-toastify/dist/ReactToastify.css";

// function App() {
//   const [currentUser, setCurrentUser] = useState(null);

//   useEffect(() => {
//     const unsubscribe = onAuthStateChanged(auth, (user) => {
//       setCurrentUser(user);
//     });
//     return () => unsubscribe();
//   }, []);

//   return (
//     <div className="min-h-screen flex flex-col bg-[#7A85C1]">
//       <Navbar user={currentUser} />
//       <div className="flex-grow">
//         <Routes>
//           <Route path="/" element={<Home />} />
//           <Route path="/about" element={<About />} />
//           <Route path="/book-service" element={<BookService />} />
//           <Route path="/contact" element={<Contact />} />
//           <Route
//             path="/login"
//             element={
//               <RedirectIfAuth>
//                 <Login />
//               </RedirectIfAuth>
//             }
//           />
//           <Route
//             path="/signup"
//             element={
//               <RedirectIfAuth>
//                 <Signup />
//               </RedirectIfAuth>
//             }
//           />
//           <Route path="/provider-details" element={<ProvideDetails />} />
//           <Route path="/selectworker" element={<SelectWorker />} />
//           <Route path="/service-details" element={<ServiceDetails />} />
//           <Route path="/services" element={<Services />} />
//           <Route
//             path="/view-requests"
//             element={
//               <ProtectedRoute>
//                 <ViewRequests />
//               </ProtectedRoute>
//             }
//           />
//           <Route path="/workerlogin" element={<WorkerLogin />} />
//           <Route
//             path="/profile"
//             element={
//               <ProtectedRoute>
//                 <ProfilePage user={currentUser} />
//               </ProtectedRoute>
//             }
//           />
//           <Route path="/service-search" element={<ServiceSearch />} />
//         </Routes>
//       </div>
//       <Footer />
//       {/* Toastify container for notifications */}
//       <ToastContainer position="top-right" autoClose={3000} />
//     </div>
//   );
// }

// export default App;


import "./App.css";
import React, { useEffect, useState } from "react";
import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import About from "./pages/About";
import BookService from "./pages/BookService";
import Contact from "./pages/Contact";
import Login from "./pages/Login";
import ProvideDetails from "./pages/ProviderDetails";
import SelectWorker from "./pages/SelectWorker";
import ServiceDetails from "./pages/ServiceDetails";
import Services from "./pages/Services";
import Signup from "./pages/Signup";
import ViewRequests from "./pages/ViewRequests";
import WorkerLogin from "./pages/WorkerLogin";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import ProtectedRoute from "./components/ProtectedRoute";
import RedirectIfAuth from "./components/RedirectIfAuth";
import ProfilePage from "./pages/ProfilePage";
import { onAuthStateChanged } from "firebase/auth";
import { auth } from "./firebaseConfig";
import ServiceSearch from "./components/ServiceSearch";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

function App() {
  const [currentUser, setCurrentUser] = useState(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setCurrentUser(user);
    });
    return () => unsubscribe();
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-[#7A85C1]">
      <Navbar user={currentUser} />
      <div className="flex-grow">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/book-service" element={<BookService />} />
          <Route path="/contact" element={<Contact />} />
          <Route
            path="/login"
            element={
              <RedirectIfAuth>
                <Login />
              </RedirectIfAuth>
            }
          />
          <Route
            path="/signup"
            element={
              <RedirectIfAuth>
                <Signup />
              </RedirectIfAuth>
            }
          />
          <Route path="/provider-details" element={<ProvideDetails />} />
          <Route path="/selectworker" element={<SelectWorker />} />
          <Route path="/service-details" element={<ServiceDetails />} />
          <Route path="/services" element={<Services />} />
          <Route
            path="/view-requests"
            element={
              <ProtectedRoute>
                <ViewRequests />
              </ProtectedRoute>
            }
          />
          <Route path="/workerlogin" element={<WorkerLogin />} />
          <Route
            path="/profile"
            element={
              <ProtectedRoute>
                <ProfilePage user={currentUser} />
              </ProtectedRoute>
            }
          />
          <Route path="/service-search" element={<ServiceSearch />} />
        </Routes>
      </div>
      <Footer />
      <ToastContainer position="top-right" autoClose={3000} />
    </div>
  );
}

export default App;
