// "use client"
// import Footer from '@/components/Footer';
// import Header from '@/components/Header';
// import Sidebar from '@/components/Sidebar';
// import React, { useState } from 'react';

// const Layout = ({ children }) => {
//   const [toggleSideBar, setToggleSidebar] = useState(false);

//   return (
//     <div className="flex h-screen overflow-hidden bg-white dark:bg-darkblack-500">
//       {/* Sidebar with transition */}
//       <div className='hidden md:block'><Sidebar toggleSideBar={toggleSideBar} setToggleSidebar={setToggleSidebar} /></div>

//       {/* Main content area */}
//       <div className="flex flex-col flex-1 min-h-screen transition-all duration-300 ease-in-out">
//         {/* Header */}
//         <Header />

//         {/* Main content with smooth scrolling */}
//         <div className="flex-1 overflow-auto p-4 bg-white dark:bg-darkblack-400 rounded-lg shadow-md">
//           {children}
//         </div>

      
//       </div>
//     </div>
//   );
// };

// export default Layout;

"use client";
import Footer from "@/components/Footer";
import Header from "@/components/dashboard/Header";
import Sidebar from "@/components/Sidebar";
import React, { useState , useEffect} from "react";
import { motion } from "framer-motion";

const Layout = ({ children }) => {
 const [loading, setLoading] = useState(true);

  useEffect(() => {
    const token = sessionStorage.getItem("adminToken");

    // Simulate small delay for better UX
    setTimeout(() => {
      if (token) {
        setLoading(false);
      } else {
        // Redirect to login if no token
        window.location.href = "/";
      }
    }, 800);
  }, []);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-screen bg-gradient-to-l from-amber-700 via-amber-900 to-amber-700">
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="flex flex-col items-center gap-4"
        >
          {/* Animated Loader */}
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
            className="w-16 h-16 border-t-4 border-b-4 border-white rounded-full"
          ></motion.div>

          {/* Text Animation */}
          <motion.p
            initial={{ opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, repeat: Infinity, repeatType: "reverse" }}
            className="text-lg text-white font-semibold tracking-wide"
          >
            Checking Admin Access...
          </motion.p>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="flex h-screen overflow-hidden bg-white dark:bg-darkblack-500">
      {/* Sidebar */}
      <div
      className="hidden md:block"
      >
        <Sidebar/>
      </div>

    
     

      {/* Main content */}
      <div className="flex flex-col flex-1 min-h-screen overflow-auto p-1 md:p-4 transition-all duration-300 ease-in-out">
        <Header />
        <div className="flex-1 px-4  bg-white dark:bg-darkblack-400">
          {children}
        </div>
      </div>
      
    </div>
  );
};

export default Layout;
