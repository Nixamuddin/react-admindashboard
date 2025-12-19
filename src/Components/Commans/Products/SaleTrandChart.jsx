import React from 'react' 
import { motion } from 'motion/react'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from "recharts";
const SaleTrandChart = () => {
  const salesData = [
	{ month: "Jan", sales: 4000 },
	{ month: "Feb", sales: 3000 },
	{ month: "Mar", sales: 5000 },
	{ month: "Apr", sales: 4500 },
	{ month: "May", sales: 6000 },
	{ month: "Jun", sales: 5500 },
];
  return (
     <motion.div 	initial={{ opacity: 0, y: 20 }}
			animate={{ opacity: 1, y: 0 }}
			transition={{ delay: 0.2 }} className='bg-gray-800 opacity-50 backdrop-blur-md p-6 rounded-xl border border-gray-700 shadow-lg'>
      <h1 className='text-lg font-medium mb-4 text-gray-100'>
        Sales Trands
        </h1>
      <div className='h-80'>
        <ResponsiveContainer width={"100%"} height={"100%"}>
          <LineChart data={salesData} >
            <CartesianGrid strokeDasharray='3 3' stroke='#374151'/>
            <XAxis dataKey={"month"} stroke='#9CA3AF' />
            <YAxis stroke='#9CA3AF' />
            <Tooltip contentStyle={{
              	backgroundColor: "rgba(31, 41, 55, 0.8)",
								borderColor: "#4B5563",
            }} itemStyle={{ color: "#E5E7EB" }} />
            	<Legend />
						<Line type='monotone' dataKey='sales' stroke='#8B5CF6' strokeWidth={2} />
          </LineChart>
         </ResponsiveContainer>
      </div>
      </motion.div>
  )
}

export default SaleTrandChart