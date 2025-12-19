import React from 'react' 
import Headers from '../Components/Commans/Headers'
import Notification from '../Components/Commans/Settigs/Notificaation'
import ProfilePage from '../Components/Commans/Settigs/ProfilePage'
import Security from '../Components/Commans/Settigs/Security'
import DangerZone from '../Components/Commans/Settigs/DangerZone'
const SettingsPage = () => {
  return (
     <div className='flex-1 overflow-auto relative z-10 '>
         <Headers title="Settings" />
         <main className='max-w-4xl mx-auto py-6 px-4 lg:px-8'>
          <ProfilePage/>
        <Notification />
        <Security />
        <DangerZone/>
        </main>
       </div>
  )
}

export default SettingsPage
