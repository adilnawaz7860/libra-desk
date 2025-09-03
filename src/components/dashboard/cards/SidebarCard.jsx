"use client"
import React from 'react'

const SidebarCard = () => {
  return (
    <div className=' border-red-400 border flex gap-2 justify-center items-center rounded-md , mb-12 md:mb-6 p-2 px-3'>
        <img alt='john'  className='rounded-full  size-12 ' src="https://th.bing.com/th/id/R.8d617a80a993913b38c3fb616cadc188?rik=0az7GzR0buFcKg&riu=http%3a%2f%2fthispix.com%2fwp-content%2fuploads%2f2015%2f06%2fpassport-008.jpg&ehk=8FKr%2bfCc1UPT9pRNr%2frLREhQrhRExXH1I90f3aORjfA%3d&risl=&pid=ImgRaw&r=0"/>
        <div>
            <h2 className='font-semibold text-white text-sm'>John Smith</h2>
            <span className='text-gray-200 text-xs'>john.s@mail.com</span>

        </div>

    </div>
  )
}

export default SidebarCard