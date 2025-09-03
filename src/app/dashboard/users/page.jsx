import React from 'react'
import UserActiveCard from '@/components/dashboard/cards/UserActiveCard';
import UserCard from '@/components/dashboard/cards/UserCard';
import UserTable from '@/components/user-table';


const page = () => {
    
    return (
        <div className='flex flex-col md:flex-row flex-1 p-3 gap-5'>
            <div className='flex flex-col gap-8 w-full'>
             <div className='grid w-full grid-cols-1 gap-8 px-4  md:grid-cols-3'>
              <UserCard/>
              <UserActiveCard/>
            
    
             </div>
             <UserTable/>
           
              
            </div>
          
    
        </div>
      )
}

export default page