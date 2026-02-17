import { useEffect, useState } from 'react'
import { IoCartOutline } from "react-icons/io5";
import shopyee_logo from "/shopyee_logo.svg"
import { useDispatch, useSelector } from 'react-redux';
import { toggleCart } from '../../store/ProductSlice/cartSlice';
import { Link } from 'react-router-dom';

export default function Navbar() {

  const Cart = useSelector(state => state.Cart)

  const dispatch = useDispatch()
  const [isActive , setIsActive] = useState(false)

  function handelCart(){
    dispatch(toggleCart())
  }

  useEffect(() => {
  const handleScroll = () => {
    setIsActive(window.scrollY > 60);
  };
  window.addEventListener("scroll", handleScroll);

  return () => {
    window.removeEventListener("scroll", handleScroll);
  };
}, []);


  return (
    <nav className={`bg-cover py-5 z-10 fixed w-screen flex justify-between px-4 md:px-10 lg:px-16 ${isActive ? "bg-white shadow-md": "bg-transparent"} transition-all `}>
      <div className='flex gap-5'>
          <span className='hidden md:block text-xl md:text-2xl lg:text-3xl font-serif'>Shopyee</span>
          <Link to={"/"}> <img className='h-10' src={shopyee_logo} alt="Image with Hanger" /> </Link> 
      </div>
      <div className='relative'>
        <IoCartOutline onClick={handelCart} className='text-4xl'/>
        <span className="bg-red-600 absolute right-0 top-6 text-white text-sm w-4 h-4 flex items-center justify-center rounded-full">{Cart.cartItems.length}</span>
      </div>
    </nav>
  )
}
