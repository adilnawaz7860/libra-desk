"use client"
import React, { useEffect, useState } from 'react'
import Table from '@/components/Table';
import CustomerCard from '@/components/dashboard/cards/CustomerCard';
import ActiveCard from '@/components/dashboard/cards/ActiveCard';
import UserCard from '@/components/dashboard/cards/UserCard';
import UserActiveCard from '@/components/dashboard/cards/UserActiveCard';
import { useCurrentUser } from '@/hooks/useCurrentUser';
import LatestUserTable from '@/components/latest-user-table';


const page = () => {
  const {user} = useCurrentUser();
  const [role , setRole] = useState("");

  useEffect(() => {
    if(user?.role){
      setRole(user.role)
    }

  } , [user])
 
  return (
    <div className='flex flex-col md:flex-row flex-1 p-3 gap-5'>
        <div className='flex flex-col gap-8 w-full'>
         <div className='grid w-full grid-cols-1 gap-8   md:grid-cols-4'>
         {role === "ADMIN" && (<CustomerCard/>)}

          {role === "ADMIN" && ( <ActiveCard/>)}
            
          <UserCard/> <UserActiveCard/>
         
        

         </div>
        <LatestUserTable/>
          
        </div>
        {/* <div className='flex flex-col gap-7 w-full md:w-[360px]'>
       
          <TransactionTable/>
         
        </div> */}

    </div>
  )
}

export default page