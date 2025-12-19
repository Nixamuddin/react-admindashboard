import { useState } from 'react'
import { Routes, Route } from 'react-router-dom'
import OverView from './Pages/OverView'
import ProductPage from './Pages/ProductPage'
import UserPage from './Pages/UserPage'
import SideBar from './Components/SideBar'
import SalePage from './Pages/SalePage'
import Orders from './Pages/Orders'
import SettingsPage from './Pages/SettingsPage'
function App() {

  return (
    <>
      <div className='flex h-screen bg-gray-900 text-gray-100'>
        <SideBar/>
          <Routes>
          <Route path="/" element={<OverView />} />
          <Route path="/products" element={<ProductPage />} />
          <Route path="/users" element={<UserPage />} />
          <Route path="/sales" element={<SalePage />} />
          <Route path="/orders" element={<Orders />} />
           <Route path="/settings" element={<SettingsPage/>} />
        </Routes>
       
        </div>
    </>
  )
}

export default App
