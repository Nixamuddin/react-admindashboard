import React from 'react' 
import { motion } from 'motion/react'
import { CartesianGrid, Legend, Line, LineChart, XAxis, YAxis, ResponsiveContainer, Tooltip } from 'recharts';
const OverviewChart = () => {
  const salesData = [
	{ name: "Jul", sales: 4200 },
	{ name: "Aug", sales: 3800 },
	{ name: "Sep", sales: 5100 },
	{ name: "Oct", sales: 4600 },
	{ name: "Nov", sales: 5400 },
	{ name: "Dec", sales: 7200 },
	{ name: "Jan", sales: 6100 },
	{ name: "Feb", sales: 5900 },
	{ name: "Mar", sales: 6800 },
	{ name: "Apr", sales: 6300 },
	{ name: "May", sales: 7100 },
	{ name: "Jun", sales: 7500 },
];

  return (
    <motion.div 	initial={{ opacity: 0, y: 20 }}
			animate={{ opacity: 1, y: 0 }}
			transition={{ delay: 0.2 }} className='bg-gray-800 opacity-50 backdrop-blur-md p-6 rounded-xl border border-gray-700 shadow-lg'>
      <h1 className='text-lg font-medium mb-4 text-gray-100'>
        Sales Overview
        </h1>
        <div className='h-80'>
          <ResponsiveContainer width={"100%"} height={300}>
          <LineChart
     

      data={salesData}
      margin={{
        top: 20,
        right: 20,
        bottom: 5,
        left: 0,
      }}
    >
      <CartesianGrid stroke="#4B5563" strokeDasharray="3 3" />
      <Line type="monotone"  stroke="rgba(216, 204, 193, 1)" strokeWidth={2} />
      <XAxis dataKey={"name"} />
              <YAxis width="auto" />
              <Tooltip contentStyle={{
                backgroundColor: "rgba(31, 41, 55, 0.8)",
                color:"#4B5563"
              }} itemStyle={{ color: "rgba(217, 231, 189, 1)" }} />
              	<Line
							type='monotone'
							dataKey='sales'
							stroke='#6366F1'
							strokeWidth={3}
							dot={{ fill: "#6366F1", strokeWidth: 2, r: 6 }}
							activeDot={{ r: 8, strokeWidth: 2 }}
            />
             <Legend />
          </LineChart>
         
      </ResponsiveContainer>
        </div>
    </motion.div>
  )
}

export default OverviewChart
