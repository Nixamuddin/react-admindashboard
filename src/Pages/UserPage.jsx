import React from 'react' 
import Headers from '../Components/Commans/Headers'
import { motion } from 'motion/react'
import StatsCard from '../Components/Commans/StatsCard'
import { UserCheck, UserPlus, UsersIcon, UserX } from "lucide-react";
import UserTable from '../Components/Commans/User/UserTable';
import UserActivityGraph from '../Components/Commans/User/UserActivityGraph';
import UserGrowthChart from '../Components/Commans/User/UserGrowthChart';
import UserDemographicChart from '../Components/Commans/User/UserDemographicChart';
const userStats = {
	totalUsers: 152845,
	newUsersToday: 243,
	activeUsers: 98520,
	churnRate: "2.4%",
};
const UserPage = () => {
  return (
      <div className='flex-1 overflow-auto relative z-10 '>
         <Headers title="User" />
         <main className='max-w-7xl mx-auto px-6 py-6 lg:px-8'>
           <motion.div className='grid gird-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4 mb-8'
             initial={{ opacity: 0, y: 20 }}
             animate={{ opacity: 1, y: 0 }}
             transition={{duration:1}}
           >
          <StatsCard name={"Total Users"} icon={UsersIcon} value={userStats.totalUsers} color='#6366F1' />
					<StatsCard name={"New Users Today"} icon={UserPlus} value={userStats.newUsersToday} color='#10B981' />
					<StatsCard name={"Active User"} icon={UserCheck} value={userStats.activeUsers} color='#F59E0B' />
					<StatsCard name={"Churn Rate"} icon={UserX} value={userStats.churnRate} color='#EF4444' />
           </motion.div>
         </main>
            
      <div className='max-w-7xl mx-auto px-6 py-6 lg:px-8'>
         
         <UserTable/>
         <section className='grid gird-cols-1 gap-5 lg:grid-cols-2 mb-8'>
          <UserGrowthChart />
          <UserActivityGraph />
          <UserDemographicChart/>
           </section>
           </div>
       </div>
  )
}

export default UserPage
