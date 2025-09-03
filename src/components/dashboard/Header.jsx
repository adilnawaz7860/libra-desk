"use client";
import { IoIosNotificationsOutline } from "react-icons/io";
import { IoSettingsOutline } from "react-icons/io5";
import { RiSearch2Line } from "react-icons/ri";
import { usePathname } from "next/navigation";
import { CiMenuBurger } from "react-icons/ci";
import { useState } from "react";
import { MdOutlineDashboardCustomize } from "react-icons/md";
import { CgMenuRightAlt } from "react-icons/cg";
import { PiCalendarDuotone } from "react-icons/pi";
import { BsChatSquareDots } from "react-icons/bs";
import SidebarCard from "./cards/SidebarCard";
import { SlGraph } from "react-icons/sl";
import { FiUsers } from "react-icons/fi";
import { RxCross2 } from "react-icons/rx";
import { UserInfo } from "../UserInfo";
import Link from "next/link";
import { ViewIcon } from "lucide-react";
import Image from "next/image";

export default function Header() {
  const pathname = usePathname();
  const [sidenav, setSideNav] = useState(false);
  const [activeNav, setActiveNav] = useState(1);
  const routeName = pathname.startsWith("/") 
  ? pathname.slice(1).split("/").pop()  // Remove "/" and get last part
  : pathname.split("/").pop(); 
  const closeSideNav = () => setSideNav(false);

  return (
    <header className="bg-white text-black p-2 flex flex-row justify-start md:justify-between items-start md:items-center relative">
      <div className="flex md:hidden justify-between w-full items-center">
        <CiMenuBurger
          onClick={() => setSideNav(!sidenav)}
          className="text-4xl cursor-pointer"
        />
        <h1 className="p-3 font-bold hidden md:block capitalize text-xl">{routeName}</h1>
      </div>

      {/* Sidebar and backdrop */}
      {sidenav && (
        <div
          className="fixed inset-0  bg-opacity-30 backdrop-blur-sm z-40"
          onClick={closeSideNav}
        />
      )}

      <div
        className={`fixed top-0 left-0 h-full w-[80%] bg-primary-dark transform ${
          sidenav ? "translate-x-0" : "-translate-x-full"
        } transition-transform duration-300 ease-in-out z-50`}
      >
        <div className="h-full rounded-tl-md rounded-bl-md p-6 space-y-6 cursor-pointer">
         <div className="flex justify-between  items-center w-full">
            <span  className=" rounded-md p-0.5 text-white"><Image
             src="/logo.png"
             alt="logo"
             width={160}
             height={160}
             priority
           /></span>
         
          
          <div>
            <RxCross2 onClick={() => setSideNav(false)} className="text-2xl text-white"/>
          </div>
         </div>

          <div className="flex flex-col h-full py-4 justify-between">
            <ul className="space-y-8 font-base  px-3 gap-2">
              <Link
              href={"/dashboard"}
                onClick={() => setActiveNav(1)}
                className={`flex items-center gap-2 font-semibold ${
                  activeNav === 1 ? "text-white" : "text-gray-300"
                }`}
              >
                <MdOutlineDashboardCustomize className="text-2xl" />
                Dashboard
              </Link>
              <Link
              href={"/dashboard/library-shops"}
                onClick={() => setActiveNav(2)}
                className={`flex items-center gap-2 font-semibold ${
                  activeNav === 2 ? "text-white" : "text-gray-300"
                }`}
              >
                <FiUsers className="text-2xl" />
                Library Shops
              </Link>
               <Link
                href={"/dashboard/users"}
                onClick={() => setActiveNav(6)}
                className={`flex items-center gap-2 font-semibold ${
                  activeNav === 6 ? "text-white" : "text-gray-300"
                }`}
              >
                <FiUsers className="text-2xl" />
                Users
              </Link>
               <Link
                href={"/dashboard/profile"}
                onClick={() => setActiveNav(3)}
                className={`flex items-center gap-2 font-semibold ${
                  activeNav === 3 ? "text-white" : "text-gray-300"
                }`}
              >
                <ViewIcon className="text-2xl" />
                Profile
              </Link>
             
            </ul>
            <SidebarCard />
          </div>
        </div>
      </div>

      {/* Route name for larger screens */}
      <div className="md:block px-6 hidden">
        <h1 className="p-1  font-bold capitalize text-3xl text-end">
          {routeName}
        </h1>
      </div>

      {/* Search and buttons */}
      <div className="flex items-center justify-end max-w-[400px] space-x-2 md:space-x-4 p-2 md:p-4 bg-white w-full md:max-w-md overflow-x-auto">
       

        {/* <button className="p-2 flex justify-center items-center bg-zinc-100 rounded-lg hover:bg-gray-200 min-w-[50px]">
          <IoIosNotificationsOutline className="text-xl" />
        </button> */}

        <div className="shrink-0">
          <UserInfo/>
        </div>
      </div>
    </header>
  );
}
