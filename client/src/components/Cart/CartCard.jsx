import React from 'react'
import { useDispatch } from 'react-redux'
import { removeItem , addItem } from '../../store/ProductSlice/cartSlice'

export default function CartCard({ products }) {
  const dispatch = useDispatch()

  return (
    <div className='border-b-2 flex flex-row sm:flex-row items-center sm:items-start p-4 py-6 space-x-4'>
      <img src={products.image} alt={products.title} className='w-24 h-24 sm:w-28 sm:h-28 object-contain flex-shrink-0' />
      <div className='flex flex-col flex-1 space-y-3'>
        <div className='flex justify-between items-start'>
          <p className='text-md font-medium leading-5'>{products.title}</p>
          <button onClick={() => dispatch(removeItem(products))} className='hover:text-red-500 pl-2 font-bold'> X </button>
        </div>

        <div className='flex flex-col sm:flex-row justify-between items-start sm:items-center space-y-2 sm:space-y-0 sm:space-x-4'>
 
          <div className='flex border-2 text-sm p-1'>
            <button onClick={() => dispatch(removeItem(products))} className='border-r-2 px-2'> - </button>
            <span className='px-2'>{products.quantity}</span>
            <button onClick={() => dispatch(addItem(products))} className='border-l-2 px-2'> + </button>
          </div>

          <p className='text-sm text-gray-600'>${products.price}/pc</p>
          <span className='font-semibold'>${(products.quantity * products.price).toFixed(2)}</span>
        </div>
      </div>
    </div>
  )
}
