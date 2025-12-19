import React from 'react' 
import {motion} from 'motion/react'
import { Icon } from 'lucide-react'
const StatsCard = ({name, icon:Icons,value,color}) => {
  return (
    <motion.div className='bg-gray-800 opacity-50 backdrop-blur-md border-b border-gray-700 shadow-lg' whileHover={{ y: -5, boxShadow: "0px,25px,50px,-12px rgba(0,0,0,0.6)" }}> 
      <div className='px-4 py-5 lg:py-6'>
        <span className='flex item-center text-gray-100 font-medium '>
          <Icons size={20} className="mr-2" style={{ color }} />
          {name}
        </span>
        <div className='mt-1 text-3xl  text-gray-100 font-semibold'>{value}</div>
      </div>
    </motion.div>
  )
}

export default StatsCard
