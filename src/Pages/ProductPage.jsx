import React from 'react'
import StatsCard from '../Components/Commans/StatsCard'
import Headers from '../Components/Commans/Headers'
import OverviewChart from '../Components/Overview/OverviewChart'
import PiChart from '../Components/Overview/PiChart'
import { motion } from 'motion/react'
import { AlertTriangle, DollarSign, Package,  TrendingUp } from 'lucide-react'
import SaleTrandChart from '../Components/Commans/Products/SaleTrandChart'
import CategoryDistribution from '../Components/Commans/Products/CategoryDistribution'
import ProductTable from '../Components/Commans/Products/ProductTable'
const ProductPage = () => {
  return (
     <div className='flex-1 overflow-auto relative z-10 '>
         <Headers title="Products" />
         <main className='max-w-7xl mx-auto px-6 py-6 lg:px-8'>
           <motion.div className='grid gird-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 mb-8'
             initial={{ opacity: 0, y: 20 }}
             animate={{ opacity: 1, y: 0 }}
             transition={{duration:1}}
           >
            	<StatsCard name='Total Products' icon={Package} value={1234} color='#6366F1' />
					<StatsCard name='Top Selling' icon={TrendingUp} value={89} color='#10B981' />
					<StatsCard name='Low Stock' icon={AlertTriangle} value={23} color='#F59E0B' />
					<StatsCard name='Total Revenue' icon={DollarSign} value={"$543,210"} color='#EF4444' />
           </motion.div>
         </main>
            
      <div className='max-w-7xl mx-auto px-6 py-6 lg:px-8'>
         <ProductTable/>
     
         <section className='grid gird-cols-1 gap-5 lg:grid-cols-2 mb-8'>
             <SaleTrandChart/>
             <CategoryDistribution/>
           </section>
           </div>
       </div>
  )
}

export default ProductPage
