import React from 'react'

const Headers = ({title}) => {
  return (
    <div className='bg-gray-800 opacity-50 backdrop-blur-md border-b border-gray-700 shadow-lg'>
      <div className='max-w-7xl mx-auto py-4 px-4 sm:px-6 lg:px-8'>
      <h1 className='text-2xl text-gray-100 font-semibold'>{title}</h1>
      </div>
      
    </div>
  )
}

export default Headers
