import ActiveCard from '@/components/dashboard/cards/ActiveCard';
import CustomerCard from '@/components/dashboard/cards/CustomerCard';
import LibraryTable from '@/components/library-table';
import React from 'react'


const page = () => {
    
    return (
        <div className='flex flex-col md:flex-row flex-1 p-3 gap-5'>
            <div className='flex flex-col gap-8 w-full'>
             <div className='grid w-full grid-cols-1 gap-8 px-4  md:grid-cols-3'>
              <CustomerCard/>
              <ActiveCard/>
            
    
             </div>
             <LibraryTable/>
           
              
            </div>
          
    
        </div>
      )
}

export default page