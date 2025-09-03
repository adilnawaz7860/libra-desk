"use client"
import React from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, Legend, ResponsiveContainer, CartesianGrid, Defs, Pattern, Rect } from 'recharts';

const data = [
  { name: 'Jan', thisYear: 60, lastYear: 70 },
  { name: 'Feb', thisYear: 70, lastYear: 80 },
  { name: 'Mar', thisYear: 50, lastYear: 75 },
  { name: 'Apr', thisYear: 65, lastYear: 70 },
  { name: 'May', thisYear: 55, lastYear: 65 },
  { name: 'Jun', thisYear: 70, lastYear: 80 },
  { name: 'Jul', thisYear: 45, lastYear: 60 },
  { name: 'Aug', thisYear: 50, lastYear: 70 },
];

const Bargraph = () => {
  const options = ['This year', 'This month', 'This week'];

  const handleChange = (e) => {
    console.log('Selected:', e.target.value);
  };

  return (
    <div className="p-6 bg-white rounded-md border-[2px] border-gray-200">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-bold">This year statistics</h2>
        <select
          onChange={handleChange}
          className="px-4 py-2 text-gray-500 outline-none border-none bg-gray-100 rounded-md w-40"
        >
          {options.map((option) => (
            <option key={option} value={option}>
              {option}
            </option>
          ))}
        </select>
      </div>

      <ResponsiveContainer width="100%" height={300}>
        <BarChart data={data} margin={{ top: 50, right: 30, left: 30, bottom: 5 }}>
          <defs>
            <pattern id="diagonalLines" patternUnits="userSpaceOnUse" width="6" height="6">
              <path d="M0 0 L6 6 M-1 5 L5 -1 M1 7 L7 1" stroke="#cfcaff" strokeWidth="1" />
            </pattern>
          </defs>
          <Legend verticalAlign="top" align="center" wrapperStyle={{ paddingBottom: '20px' }} />
          <CartesianGrid strokeDasharray="3 3" horizontal={true} vertical={false} />
          <XAxis dataKey="name" axisLine={false} tickLine={false} />
          <YAxis tickMargin={20} tickCount={5} interval={0} axisLine={false} tickLine={false} />
          <Tooltip />
          <Bar dataKey="thisYear" fill="#000" name="This Year" barSize={30} />
          <Bar dataKey="lastYear" fill="url(#diagonalLines)" name="Last Year" barSize={30} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
};

export default Bargraph;
