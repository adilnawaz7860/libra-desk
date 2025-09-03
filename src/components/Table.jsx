"use client";
import React from "react";

const data = [
  {
    id: 1,
    name: "Martin Mitchel",
    status: "New Customer",
    orderNumber: "#00278957",
    location: "California",
    amount: "$275.00",
    img: "https://th.bing.com/th/id/R.8d617a80a993913b38c3fb616cadc188?rik=0az7GzR0buFcKg&riu=http%3a%2f%2fthispix.com%2fwp-content%2fuploads%2f2015%2f06%2fpassport-008.jpg&ehk=8FKr%2bfCc1UPT9pRNr%2frLREhQrhRExXH1I90f3aORjfA%3d&risl=&pid=ImgRaw&r=0",
  },
  {
    id: 2,
    name: "Cody Fisher",
    status: "Signed up",
    orderNumber: "#00278375",
    location: "Miami",
    amount: "$320.00",
    img: "https://img.freepik.com/premium-photo/photo-document-passport-id-mature-caucasian-man-suit_262388-3596.jpg?w=2000",
  },
  {
    id: 3,
    name: "Esther Howard",
    status: "New Customer",
    orderNumber: "#00278790",
    location: "New York",
    amount: "$290.00",
    img: "https://t4.ftcdn.net/jpg/10/95/99/09/360_F_1095990900_ontYLsAsr22QE9sIbwGyvnqFCLIBFjjZ.jpg",
  },
];

const Table = () => {
  const options = ["This year", "This month", "This week"];

  const handleChange = (e) => {
    console.log("Selected:", e.target.value);
  };

  return (
    <div className="p-4 flex flex-col gap-4 bg-white rounded-md border border-gray-200 shadow-sm w-full max-w-[350px] md:max-w-full overflow-auto">
      {/* Header with Dropdown */}
      <div className="flex justify-between items-center mb-4 gap-2">
        <h2 className="text-md md:text-lg  font-bold">Recent Activity</h2>
        <select
          onChange={handleChange}
          className="px-4 py-2 text-gray-500 bg-gray-100 rounded-md border border-gray-300 w-30 md:w-40"
        >
          {options.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
      </div>

      {/* Table wrapper with internal scroll */}
      <div className="w-full overflow-x-auto">
        <table className="w-full min-w-[600px] border-collapse">
          <thead className="text-gray-500 text-sm font-semibold">
            <tr>
              <th className=" text-left whitespace-nowrap">Customer</th>
              <th className="text-left whitespace-nowrap">Status</th>
              <th className="text-left whitespace-nowrap">Order Number</th>
              <th className="text-left whitespace-nowrap">Location</th>
              <th className="text-left whitespace-nowrap">Amount</th>
            </tr>
          </thead>
          <tbody>
            {data.map((item) => (
              <tr key={item.id} className="border-b border-gray-300 border-dashed text-sm">
                <td className="py-4 flex items-center gap-3">
                  <img
                    src={item.img}
                    alt={item.name}
                    className="w-10 h-10 rounded-md"
                  />
                  <span>{item.name}</span>
                </td>
                <td className="">{item.status}</td>
                <td className="">{item.orderNumber}</td>
                <td className="">{item.location}</td>
                <td className=" font-medium">{item.amount}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Table;
