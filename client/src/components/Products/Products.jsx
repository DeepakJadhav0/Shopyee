import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { useParams } from 'react-router-dom'
import { FetchApi } from '../../store/ProductSlice/productSlice'
import Navbar from '../Header/Navbar'
import Footer from '../Footer/Footer'
import PageCart from "../Cart/PageCart"

export default function Products() {
  const products = useSelector(state => state.products)
  const dispatch = useDispatch()

  useEffect(() => {
    dispatch(FetchApi())
  }, [dispatch])

  const { id } = useParams()

  const foundProduct = products.items?.find(item => item.id == id)

  if (!foundProduct) {
    return (
      <div className="flex h-screen w-screen justify-center items-center">
        Loading product...
      </div>
    )
  }

  return (
    <>
      <Navbar />
      <PageCart/>
      <div className="flex flex-col lg:flex-row h-auto sm:h-auto md:h-screen justify-center items-center gap-6 sm:gap-12 md:gap-20 px-4 sm:px-8 lg:px-20 py-8">
        <div className="flex justify-center w-full sm:w-[300px] md:w-[400px] lg:w-[500px]">
          <img
            src={foundProduct.images || foundProduct.image}
            alt={foundProduct.title}
            className="w-full h-96 object-contain"
          />
        </div>

        <div className="w-full sm:w-[300px] md:w-[400px] lg:w-[500px] space-y-4 sm:space-y-5">
          <p className="text-2xl sm:text-3xl font-semibold text-center sm:text-left">{foundProduct.title}</p>
          <p className="text-xl sm:text-2xl font-semibold text-red-400 text-center sm:text-left">
            ${foundProduct.price}
          </p>
          <p className="font-medium text-center sm:text-left">{foundProduct.description}</p>
          <div className="flex justify-center sm:justify-start">
            <button className="bg-gray-800 text-white p-3 hover:bg-gray-500 rounded-md w-full sm:w-auto">
              Add to Cart
            </button>
          </div>
        </div>
      </div>
      <Footer />
    </>
  )
}
