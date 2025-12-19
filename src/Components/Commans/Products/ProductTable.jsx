import React, { useState } from 'react' 
import { motion } from 'motion/react'
import { Edit, Search, Trash2 } from 'lucide-react'
const ProductTable = () => {
   const PRODUCT_DATA = [
	{ id: 1, name: "Wireless Earbuds", category: "Electronics", price: 59.99, stock: 143, sales: 1200 },
	{ id: 2, name: "Leather Wallet", category: "Accessories", price: 39.99, stock: 89, sales: 800 },
	{ id: 3, name: "Smart Watch", category: "Electronics", price: 199.99, stock: 56, sales: 650 },
	{ id: 4, name: "Yoga Mat", category: "Fitness", price: 29.99, stock: 210, sales: 950 },
	{ id: 5, name: "Coffee Maker", category: "Home", price: 79.99, stock: 78, sales: 720 },
];

  const [searchTerm, setSaerchTerm] = useState("");
  const [filterData, setFilterData] = useState(PRODUCT_DATA);

  const handleSearch = (e) => {
    const term = e.target.value.toLowerCase();
    setSaerchTerm(term);
    const filter =PRODUCT_DATA.filter((item) => item.name.toLocaleLowerCase().includes(term) || item.category.toLocaleLowerCase().includes(term));
    setFilterData(filter);
  }
 
  return (
    <motion.div 	initial={{ opacity: 0, y: 20 }}
			animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.2 }} className='bg-gray-800 opacity-50 backdrop-blur-md p-6 mb-6 rounded-xl border border-gray-700 shadow-lg'>
     
      <div className='lg:flex items-center lg:justify-between mb-6'>
        <h1 className='text-xl font-semibold text-gray-100'>Product List</h1>
        <div className='relative'>
          <input onChange={handleSearch} value={searchTerm} type="text" placeholder='Search Products...' className='bg-gray-700 text-white  rounded-lg pl-10 pr-4 py-1 placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-400' />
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
              Category
              </th>
                 <th className='px-6 py-3 text-xm font-medium text-gray-400 uppercase text-left tracking-wider '>
              Price
              </th>
                 <th className='px-6 py-3 text-xm font-medium text-gray-400 uppercase text-left tracking-wider '>
              stock
              </th>
                 <th className='px-6 py-3 text-xm font-medium text-gray-400 uppercase text-left tracking-wider '>
              sales
              </th>
                 <th className='px-6 py-3 text-xm font-medium text-gray-400 uppercase text-left tracking-wider '>
              Actions
              </th>
            </tr>
          </thead>
          <tbody className='divide-y divide-gray-700'>
            {filterData.map((product) => (
               <motion.tr 	key={product.id}
								initial={{ opacity: 0 }}
								animate={{ opacity: 1 }}
								transition={{ duration: 0.3 }} >
            
                <td className='px-6 py-4 text-sm font-medium text-gray-100 flex gap-2 whitespace-nowrap items-center'>
                  <img src="https://images.unsplash.com/photo-1627989580309-bfaf3e58af6f?w=500&auto=format&fit=crop&q=60&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Nnx8d2lyZWxlc3MlMjBlYXJidWRzfGVufDB8fDB8fHww" alt="image" className='size-10 rounded-full'/>
                  {product.name}
                </td>
                <td className='px-6 py-4 text-sm whitespace-nowrap text-gray-100'>
                {product.category}
                </td>
                 <td className='px-6 py-4 text-sm whitespace-nowrap text-gray-100'>
                $ {product.price}
                </td>
                 <td className='px-6 py-4 text-sm whitespace-nowrap text-gray-100'>
                {product.stock}
                </td>
                 <td className='px-6 py-4 text-sm whitespace-nowrap text-gray-100'>
                {product.sales}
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

export default ProductTable