import React from 'react'
import { FaArrowRight } from "react-icons/fa";
import { RiDeleteBin6Line } from "react-icons/ri";
import { useDispatch, useSelector } from 'react-redux';
import { toggleCart, claerAll } from '../../store/ProductSlice/cartSlice';
import CartCard from './CartCard';

export default function PageCart() {

  const Cart = useSelector(state => state.Cart)
  const dispatch = useDispatch()

  function handelCart() {
    dispatch(toggleCart())
  }

  const subTotal = Cart.cartItems.reduce((total, item) => {
    return total + item.price * item.quantity
  }, 0)

  return (
    <aside className={`fixed shadow-xl transition-all duration-500 ease-in-out top-0 right-0 z-20 h-screen bg-white 
      w-full sm:w-[480px] ${Cart.isCartOpen ? "translate-x-0" : "translate-x-full"}`}>
      <section className='flex flex-col h-full'>
        

        <div className='border-b-2 p-6 flex justify-between items-center'>
          <h2 className='text-xl font-serif font-bold'>Shopping Bag</h2>
          <FaArrowRight onClick={handelCart} className='text-xl cursor-pointer'/>
        </div>


        <div className='flex-1 overflow-y-auto px-4 py-2'>
          {Cart.cartItems.length === 0 ? (
            <p className='text-center text-gray-500 mt-10'>Your cart is empty</p>
          ) : (
            Cart.cartItems.map((item) => (
              <CartCard key={item.id} products={item}/>
            ))
          )}
        </div>


        <div className='border-t-2 p-5'>
          <div className='flex flex-col sm:flex-row justify-between items-start sm:items-center gap-3'>
            <p className='text-xl font-bold'>SubTotal: ${subTotal.toFixed(2)}</p>
            <button 
              onClick={() => dispatch(claerAll())} 
              className='flex items-center justify-center p-3 bg-red-500 text-xl text-white rounded'
            >
              <RiDeleteBin6Line/>
            </button>
          </div>
          <button className='bg-gray-600 text-white p-3 my-3 w-full rounded'>Check out</button>
        </div>

      </section>
    </aside>
  )
}
