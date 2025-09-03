"use client"
import { PiDotsThreeVerticalLight } from "react-icons/pi";
import { IoArrowUpOutline } from "react-icons/io5";
import { useState , useEffect } from "react";
import { getLibCount } from "@/services/libraryService";
import { LuUserRound , LuUsersRound } from "react-icons/lu";
import useStatusStore from "@/store/statusStore";


const CustomerCard = () => {
    const {status}  = useStatusStore()
  
  const [totalLibrary , setTotalLibrary] = useState(0)
   useEffect(() => {
      const fetchLibraries = async () => {
        try {
          const res = await getLibCount();
      
          setTotalLibrary(res.countTotal);
        } catch (error) {
          console.error("Error fetching libraries:", error);
        } finally {
         
        }
      };
  
      fetchLibraries();
    }, [status]);
    return (
      <div className={`border border-gray-200 rounded-md space-y-4 p-5 bg-white`}>
          <div className='flex justify-between items-center w-full'><div className='rounded-full p-1.5 border-[2px] border-gray-800'>
          <LuUsersRound className="text-2xl"/></div>
          {/* <span><PiDotsThreeVerticalLight className="text-3xl text-gray-500"/></span> */}
          </div>
          <h2 className="text-lg font-base text-gray-500">Total Libraries</h2>
          <div className='flex justify-between items-center'>
              <h2 className="text-2xl font-semibold tracking-wide">{totalLibrary}</h2>
              
                 
             
  
          </div>
  
      </div>
    )
  }
  
  export default CustomerCard