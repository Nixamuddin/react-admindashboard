import React from 'react'
import SettingSection from './SettingSection'
import { User } from 'lucide-react'
const ProfilePage = () => {
  return (
    <SettingSection icon={User} title="Profile">
    
      <div className='flex flex-col sm:flex-row  items-center mb-6'>
        <img src="https://randomuser.me/api/portraits/men/3.jpg" alt="profile" className='rounded-full w-20 h-20 object-cover  mr-4' />
        
        <div>
          <h1 className='text-xl font-semibold text-gray-100'>Nizam Uddin</h1>
          <p className='text-gray-400'>Software Engineer</p>
        </div>
        
       
       
      </div>
 <button className='bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg w-full sm:w-auto'>Edit Profile</button>
    </SettingSection>
  )
}

export default ProfilePage
