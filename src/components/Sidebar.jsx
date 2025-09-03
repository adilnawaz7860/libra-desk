
"use client"
import { MdOutlineDashboardCustomize } from "react-icons/md";
import { FiUsers } from "react-icons/fi";
import { CgMenuRightAlt } from "react-icons/cg";
import { PiCalendarDuotone } from "react-icons/pi";
import { BsChatSquareDots } from "react-icons/bs";
import { SlGraph } from "react-icons/sl";
import { useEffect, useState } from "react";
import SidebarCard from "./dashboard/cards/SidebarCard";
import Link from "next/link";
import Image from "next/image";
import useNavigationStore from "@/store/navigationStore";
import { getCurrentUser } from "@/services/authService";
import { ViewIcon } from "lucide-react";


const Sidebar = () => {
    const [toggleSidebar, setToggleSidebar] = useState(false);
  const [role ,setRole] = useState("");
   const [ activeNav, setActiveNav ] = useState(1);
   console.log(activeNav , "activeNav")

   useEffect(() => {
    const fetchUser = async () => {
      try {
        const res = await getCurrentUser();
         setRole(res?.user?.role);
      } catch (err) {
          console.log(err)
      } 
    };
    fetchUser();
    }, [])
  
  return (
    <div
    
    className={`border border-l-2 ${toggleSidebar ? "w-[70px] p-1 py-6" : "w-[240px] p-6 "}  h-full  rounded-tl-md bg-primary-dark rounded-bl-md  space-y-6 cursor-pointer
      transition-all duration-300 ease-in-out
      
    `}
  >
    <h2 style={{margin : 0}} className={`text-2xl ${toggleSidebar ? "px-3" : "px-4"} m-0 flex justify-start  gap-2 items-center font-bold text-center`}>
      <span onClick={() => setToggleSidebar(!toggleSidebar)} className=" rounded-md p-0.5 text-white"><Image
  src="/logo.png"
  alt="logo"
  width={160}
  height={160}
  priority
/></span>
      <p className={`${toggleSidebar ? "hidden" : "block"}`}></p></h2>
      <div className="flex flex-col h-full py-4 justify-between items-start">
      <ul className="space-y-8 font-base justify-start text-gray-300  px-3 gap-2 items-center text-center flex-col  p-2">
      <Link href="/dashboard" onClick={() => setActiveNav(1)} className={`flex justify-start font-semibold ${activeNav === 1 ? "text-white" : "text-gray-300 "} gap-2 items-center`}> <MdOutlineDashboardCustomize className="text-2xl"/><p className={`${toggleSidebar ? "hidden" : "block"}`}>Dashboard</p></Link>
      { role === "ADMIN" &&
        (<Link href="/dashboard/library-shops" onClick={() => setActiveNav(2)} className={`flex ${activeNav === 2 ? "text-white" : "text-gray-300 "} justify-start font-semibold    gap-2 items-center`} >
        <FiUsers  className="text-2xl"/> <p className={`${toggleSidebar ? "hidden" : "block"}`}>Library Shops</p></Link>)
      }
      <Link href="/dashboard/users" onClick={() => setActiveNav(6)} className={`flex ${activeNav === 6 ? "text-white" : "text-gray-300 "} justify-start font-semibold    gap-2 items-center`} >
        <FiUsers  className="text-2xl"/> <p className={`${toggleSidebar ? "hidden" : "block"}`}>Users</p></Link>
         <Link href="/dashboard/profile" onClick={() => setActiveNav(8)} className={`flex ${activeNav === 8 ? "text-white" : "text-gray-300 "} justify-start font-semibold    gap-2 items-center`} >
        <ViewIcon  className="text-2xl"/> <p className={`${toggleSidebar ? "hidden" : "block"}`}>Profile</p></Link>
       
    </ul>
    <div className={`${toggleSidebar ? "hidden" : "block bg-red-400 border border-amber-400"}`}>
    <SidebarCard/>
    </div>
    

      </div>
  
  </div>
  )
}

export default Sidebar