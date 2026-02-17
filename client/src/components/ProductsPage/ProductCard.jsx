import { motion } from "framer-motion";
import { useState } from "react";
import { TbEyeShare } from "react-icons/tb";
import { useDispatch } from "react-redux";
import { addItem } from "../../store/ProductSlice/cartSlice";
import { Link } from "react-router-dom";

export default function ProductCard({ product }) {
  const [clicked , setClicked] = useState(false)
  const rating = Math.round(product.rating?.rate || 0);

  const dispatch = useDispatch()

  function handelClick(){
    setClicked(true)
    setTimeout(()=>{
      setClicked(false)
    },3000)

    dispatch(addItem(product))
  }

  return (
    <motion.div
      className="bg-white cursor-default w-full group sm:w-80 md:w-72 lg:w-80 rounded-xl shadow-md hover:shadow-xl transition-transform transform hover:-translate-y-1 flex flex-col overflow-hidden"
      initial={{ opacity: 0, y: 30 }}      // start invisible, slightly down
      whileInView={{ opacity: 1, y: 0 }}   // animate **when scrolled into view**
      viewport={{ once: true, amount: 0.2 }} // triggers once when 20% visible
      transition={{ duration: 0.5, ease: "easeOut" }}
    >

      <div className="h-56 relative flex items-center justify-center p-4 bg-gray-50">
        <img
          src={product.image}
          alt={product.title}
          className="h-full group-hover:scale-110 group-hover:-translate-y-2 transition-all ease-in-out duration-300 object-contain"
          loading="lazy"
        />
        <div className="bg-gray-200/80 absolute top-3 right-[-50px] ease-in-out hover:bg-gray-800 transition-all duration-500 group-hover:right-2 flex rounded-full p-1 justify-center ">
         <Link to={`/product/${product.id}`}><TbEyeShare className="text-3xl text-gray-700/80"/></Link>
        </div>
      </div>


      <div className="px-4 pb-4 flex flex-col flex-1">
        <h3 className="text-sm font-bold line-clamp-2 mb-1">{product.title}</h3>
        <p className="text-xs text-gray-500 capitalize mb-2">{product.category}</p>

        <div className="flex items-center justify-between mt-auto mb-2">
          <span className="text-lg font-bold text-gray-900">${product.price}</span>
          <div className="flex items-center gap-1">
            <span className="text-sm text-yellow-500">{"★".repeat(rating)}</span>
            <span className="text-xs text-gray-500">({product.rating?.count || 0})</span>
          </div>
        </div>

        <button onClick={handelClick}  className="relative mt-2 bg-black text-white py-2 px-6 rounded-lg overflow-hidden border border-black focus:outline-none active:outline-none">
          <span className={`relative z-10 font-semibold ${clicked ? "text-black" : "text-white"}`}> {clicked ? "Added Cart" : "Add to Cart"} </span>
          <span  className={`absolute top-0 left-0 h-full bg-[#F9F0E5] ${clicked ? "fill-active" : "w-0"}`}></span>
        </button>
      </div>
    </motion.div>
  );
}
