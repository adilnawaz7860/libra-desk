"use client"
import { useState , useEffect } from "react";
import { LuUsersRound } from "react-icons/lu";
import useStatusStore from "@/store/statusStore";
import { getUserCount } from "@/services/userService";


const UserCard = () => {
    const {status}  = useStatusStore()
  
  const [totalUser , setTotalUser] = useState(0)
   useEffect(() => {
      const fetchLibraries = async () => {
        try {
          const res = await getUserCount();
      
          setTotalUser(res.countTotal);
        } catch (error) {
          console.error("Error fetching users:", error);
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
          <h2 className="text-lg font-base text-gray-500">Total Users</h2>
          <div className='flex justify-between items-center'>
              <h2 className="text-2xl font-semibold tracking-wide">{totalUser}</h2>
              
                 
             
  
          </div>
  
      </div>
    )
  }
  
  export default UserCard