import ActiveCard from '@/components/dashboard/cards/ActiveCard';
import CustomerCard from '@/components/dashboard/cards/CustomerCard';
import CustomerTable from '@/components/library-table';
import React from 'react'
import { LuUserRound , LuUsersRound } from "react-icons/lu";
import { SiMoleculer } from "react-icons/si";

const page = () => {
     const marketingCards = [
        { 
          id : 1,
          name : "Lead",
          total : "1,279",
          status : "25",
         
          comp : LuUserRound
        },
        {   id : 2,
          name : "User",
          total : "2,519",
          status : "1.3",
          comp : LuUsersRound
        },
        {
            id : 3,
            name : "User to Lead",
            total : "2.47%",
            status : "1.3",
            comp : SiMoleculer
          }
      ]
    return (
        <div className='flex flex-col md:flex-row flex-1 p-3 gap-5'>
            <div className='flex flex-col gap-8 w-full'>
             <div className='grid w-full grid-cols-1 gap-8   md:grid-cols-3'>
              {
                marketingCards.map((item) => (
                  <CustomerCard status={item.status} key={item.name} name={item.name} Comp={item.comp} total={item.total} />
                ))
              }
             
            
    
             </div>
             <CustomerTable/>
           
              
            </div>
          
    
        </div>
      )
}

export default page