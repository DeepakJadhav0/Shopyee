import React from 'react'
import PageCart from '../components/Cart/PageCart'
import Footer from '../components/Footer/Footer'
import Navbar from '../components/Header/Navbar'
import Hero from '../components/Hero/Hero'
import ProductsPage from '../components/ProductsPage/ProductsPage'

export default function AppLayout() {
  return (
<>
    <Navbar/>
    <PageCart/>
    <Hero/>
    <ProductsPage/>
    <Footer/>
    </>
  )
}
