import React, { useState } from 'react' 
import { motion } from 'motion/react'
import { Edit, Search, Trash2 } from 'lucide-react'
const UserTable = () => {
const userData = [
	{ id: 1, name: "John Doe", email: "john@example.com", role: "Customer", status: "Active" },
	{ id: 2, name: "Jane Smith", email: "jane@example.com", role: "Admin", status: "Active" },
	{ id: 3, name: "Bob Johnson", email: "bob@example.com", role: "Customer", status: "Inactive" },
	{ id: 4, name: "Alice Brown", email: "alice@example.com", role: "Customer", status: "Active" },
	{ id: 5, name: "Charlie Wilson", email: "charlie@example.com", role: "Moderator", status: "Active" },
];

  const [searchTerm, setSaerchTerm] = useState("");
  const [filterData, setFilterData] = useState(userData);

  const handleSearch = (e) => {
    const term = e.target.value.toLowerCase();
    setSaerchTerm(term);
    const filter =userData.filter((item) => item.name.toLocaleLowerCase().includes(term) || item.email.toLocaleLowerCase().includes(term));
    setFilterData(filter);
  }
 
  return (
    <motion.div 	initial={{ opacity: 0, y: 20 }}
			animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.2 }} className='bg-gray-800 opacity-50 backdrop-blur-md p-6 mb-6 rounded-xl border border-gray-700 shadow-lg'>
     
      <div className='lg:flex items-center lg:justify-between mb-6'>
        <h1 className='text-xl font-semibold text-gray-100'>User List</h1>
        <div className='relative'>
          <input onChange={handleSearch} value={searchTerm} type="text" placeholder='Search User...' className='bg-gray-700 text-white  rounded-lg pl-10 pr-4 py-1 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-400' />
                <Search className='absolute left-3 top-2.5  text-gray-400' size={18}/>
        </div>
      </div>
      <div className='overflow-x-auto'>
        <table className='min-w-full divide-y divide-gray-700 '>
          <thead>
            <tr>
              <th className='px-6 py-3 text-xm font-medium text-gray-400 uppercase text-left tracking-wider '>
              Name
              </th>
                 <th className='px-6 py-3 text-xm font-medium text-gray-400 uppercase text-left tracking-wider '>
              Email
              </th>
                 <th className='px-6 py-3 text-xm font-medium text-gray-400 uppercase text-left tracking-wider '>
              Role
              </th>
                 <th className='px-6 py-3 text-xm font-medium text-gray-400 uppercase text-left tracking-wider '>
              Status
              </th>
                 <th className='px-6 py-3 text-xm font-medium text-gray-400 uppercase text-left tracking-wider '>
              Actions
              </th>
            </tr>
          </thead>
          <tbody className='divide-y divide-gray-700'>
            {filterData.map((user) => (
               <motion.tr 	key={user.id}
								initial={{ opacity: 0 }}
								animate={{ opacity: 1 }}
								transition={{ duration: 0.3 }} >
            
                <td className='px-6 py-4 text-sm font-medium text-gray-100 flex gap-2 whitespace-nowrap items-center'>
                 <div className='size-10 rounded-full bg-gradient-to-r from-purple-500 to-blue-600 flex items-center justify-center text-white font-semibold'>
  {user.name.charAt(0)}
</div>

                  {user.name}
                </td>
                <td className='px-6 py-4 text-sm whitespace-nowrap text-gray-100'>
                {user.email}
                </td>
                 <td className='px-6 py-4 text-sm whitespace-nowrap text-gray-100'>
                 {user.role}
                </td>
                <td className={`px-6 py-4 text-sm whitespace-nowrap text-gray-100 ${user.status ==="Active"? "text-green-500":"text-red-500" }`}>
                {user.status}
                </td>
                 <td className='px-6 py-4 text-sm whitespace-nowrap text-gray-100'>
                	<button className='text-indigo-400 hover:text-indigo-300 mr-2'>
										<Edit size={18} />
									</button>
									<button className='text-red-400 hover:text-red-300'>
										<Trash2 size={18} />
									</button>
                </td>
            </motion.tr>
            ))}
           
          </tbody>
        </table>
      </div>
    
    </motion.div>
  )
}

export default UserTable