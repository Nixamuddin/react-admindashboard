import React from 'react'
import Headers from '../Components/Commans/Headers'
import { motion } from 'motion/react'
import StatsCard from '../Components/Commans/StatsCard'
import { BarChart2, ShoppingBag, Users, Zap } from 'lucide-react'
import OverviewChart from '../Components/Overview/OverviewChart'
import PiChart from '../Components/Overview/PiChart'
const OverView = () => {
  return (
    <div className='flex-1 overflow-auto relative z-10 '>
      <Headers title="Overview" />
      <main className='max-w-7xl mx-auto px-6 py-6 lg:px-8'>
        <motion.div className='grid gird-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 mb-8'
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{duration:1}}
        >
          <StatsCard name="Total Sales" icon={Zap} value="$ 23,4546" color="#8B5CF6" />
          <StatsCard name="Total Users" icon={Users} value="1245" color="#F59E0B" />
          <StatsCard name="New Product" icon={ShoppingBag} value="2345" color="#EC4899" />
          <StatsCard name="Conversion Rate" icon={BarChart2} value="12.67%" color="#3B82F6" />
        </motion.div>
      </main>

      <div className='max-w-7xl mx-auto px-6 py-6 lg:px-8'>
      <section className='grid gird-cols-1 gap-5 lg:grid-cols-2 mb-8'>
          <OverviewChart />
          <PiChart/>
        </section>
        </div>
    </div>
  )
}

export default OverView
