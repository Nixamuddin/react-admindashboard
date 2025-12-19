import React from 'react'
import UserTable from '../Components/Commans/User/UserTable'
import Headers from '../Components/Commans/Headers'
import { motion } from 'motion/react'
import { CreditCard, DollarSign,ShoppingBag,TrendingUp } from 'lucide-react';
import StatsCard from '../Components/Commans/StatsCard';
import SalesOverviewChart from '../Components/Commans/Sales/SaleOverviewChart';
import SaleByCategoryChart from '../Components/Commans/Sales/SaleByCategoryChart';
import DaillySaleChart from '../Components/Commans/Sales/DaillySaleChart';
const salesStats = {
	totalRevenue: "$1,234,567",
	averageOrderValue: "$78.90",
	conversionRate: "3.45%",
	salesGrowth: "12.3%",
};

const SalePage = () => {
  return (
  <div className='flex-1 overflow-auto relative z-10 '>
         <Headers title="Sales" />
         <main className='max-w-7xl mx-auto px-6 py-6 lg:px-8'>
           <motion.div className='grid gird-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 mb-8'
             initial={{ opacity: 0, y: 20 }}
             animate={{ opacity: 1, y: 0 }}
             transition={{duration:1}}
           >
          <StatsCard name={"Total Revenue"} icon={DollarSign} value={salesStats.totalRevenue} color='#6366F1' />
					<StatsCard name={"Average Order Value"} icon={ShoppingBag} value={salesStats.averageOrderValue} color='#10B981' />
					<StatsCard name={"Conversion Rate"} icon={TrendingUp} value={salesStats.conversionRate} color='#F59E0B' />
					<StatsCard name={"Sale Growth"} icon={CreditCard} value={salesStats.salesGrowth} color='#EF4444' />
           </motion.div>
         </main>
            
      <div className='max-w-7xl mx-auto px-6 py-6 lg:px-8'>
         
         <SalesOverviewChart/>
         <section className='grid gird-cols-1 gap-5 lg:grid-cols-2 mb-8'>
          <SaleByCategoryChart />
          <DaillySaleChart/>
           </section>
           </div>
       </div>
  )
}

export default SalePage