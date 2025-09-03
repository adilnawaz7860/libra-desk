"use client"
import { PiDotsThreeVerticalLight } from "react-icons/pi";
import { IoArrowUpOutline } from "react-icons/io5";
import { CiDesktop } from "react-icons/ci";
import { useEffect, useState } from "react";
import useStatusStore from "@/store/statusStore";
import { getUserCount } from "@/services/userService";

const users = [
  { id: 1, src: "https://img.freepik.com/premium-photo/photo-document-passport-id-mature-caucasian-man-suit_262388-3596.jpg?w=2000"},
  { id: 2, src: "https://img.freepik.com/premium-photo/photo-document-passport-id-mature-caucasian-man-suit_262388-3596.jpg?w=2000"},
  { id: 3, src: "https://img.freepik.com/premium-photo/photo-document-passport-id-mature-caucasian-man-suit_262388-3596.jpg?w=2000"},
  
];


const UserActiveCard = () => {
  const {status}  = useStatusStore()
   const [activeLibrary , setActiveLibrary] = useState(0)
     useEffect(() => {
        const fetchUsers = async () => {
          try {
            const res = await getUserCount();
        
            setActiveLibrary(res.countActive);
          } catch (error) {
            console.error("Error fetching users:", error);
          } finally {
            // setLoading(false);
          }
        };
    
        fetchUsers();
      }, [status]);
    return (
      <div className={`border border-gray-200 rounded-md space-y-3 p-5 bg-white`}>
          <div className='flex justify-between items-center w-full'><div className='rounded-full p-1.5 border-[2px] border-gray-800'>
          <CiDesktop className="text-2xl text-black"/></div>
          {/* <span><PiDotsThreeVerticalLight className="text-3xl text-gray-500"/></span> */}
          </div>
          <h2 className="text-lg font-base text-gray-500">Active Users</h2>
          <div className='flex justify-between items-center'>
              <h2 className="text-2xl font-semibold tracking-wide">{activeLibrary}</h2>
              <div className="flex items-center -space-x-4">
     
     
    </div>
                 
             
  
          </div>
  
      </div>
    )
  }
  
  export default UserActiveCard