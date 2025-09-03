"use client"
import React from 'react'

const data = [
    {
      id: 1,
      name: "Martin Mitchel",
      time: "12:30 PM",
      amount: "-129.25 USD",
      img: "https://th.bing.com/th/id/R.8d617a80a993913b38c3fb616cadc188?rik=0az7GzR0buFcKg&riu=http%3a%2f%2fthispix.com%2fwp-content%2fuploads%2f2015%2f06%2fpassport-008.jpg&ehk=8FKr%2bfCc1UPT9pRNr%2frLREhQrhRExXH1I90f3aORjfA%3d&risl=&pid=ImgRaw&r=0", // Replace with real image URL
    },
    {
      id: 2,
      name: "Cody Fisher",
      time: "1:30 PM",
      amount: "-220.19 USD",
      img: "https://img.freepik.com/premium-photo/photo-document-passport-id-mature-caucasian-man-suit_262388-3596.jpg?w=2000",
    },
    {
      id: 3,
      name: "Jane Cooper",
      time: "2:30 PM",
      amount: "-374.26 USD",
      img: "https://t4.ftcdn.net/jpg/10/95/99/09/360_F_1095990900_ontYLsAsr22QE9sIbwGyvnqFCLIBFjjZ.jpg",
    },
    {
        id: 4,
        name: "Esther Howard",
        time: "12:30 PM",
        amount: "-179.43 USD",
        img : "https://passport-photos.ai/wp-content/uploads/2023/07/Photo9.png"
      },
      {
        id: 5,
        name: "Darrel Steward",
        time: "2:45 PM",
        amount: "-149.39 USD",
        img: "https://img.freepik.com/premium-photo/happy-man-ai-generated-portrait-user-profile_1119669-1.jpg"
      },
      {
        id: 6,
        name: "Darrel Steward",
        time: "2:45 PM",
        amount: "-149.39 USD",
        img: "https://img.freepik.com/premium-photo/happy-man-ai-generated-portrait-user-profile_1119669-1.jpg"
      },
  ];

const TransactionTable = () => {
  return (
    <div className="p-4 h-full bg-white rounded-md border border-gray-200 shadow-sm relative">
    <div className="flex justify-between items-center mb-4">
 <h2 className="text-xl font-bold">Customer transaction</h2>
 <button className="text-gray-600 text-center text-lg p-1  outline-none border-none bg-gray-100 rounded-md w-10">⋯</button>
</div>

<div className='space-y-4'>
    {
        data.map((item) => (
            <div key={item.id} className="border-b border-dashed flex justify-between items-center  border-gray-300 text-sm">
            <div className="py-3 flex items-center gap-3">
              <img
                src={item.img}
                alt={item.name}
                className="w-10 h-10 rounded-lg"
              />
             <div className='flex flex-col'>
             <span className="font-semibold">{item.name}</span>
             <span className="text-xs text-zinc-400">Today {item.time}</span>
             </div>
            </div>
            <div>
                {item.amount}
            </div>
           
          </div>
        ))
    }
</div>

 
 </div>
  )
}

export default TransactionTable