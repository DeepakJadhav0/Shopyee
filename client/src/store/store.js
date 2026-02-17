import {configureStore} from "@reduxjs/toolkit"
import productSlice from "./ProductSlice/productSlice"
import  cartSlice  from "./ProductSlice/cartSlice"

export const store = configureStore({
    reducer : {
        products : productSlice,
        Cart : cartSlice.reducer
    }
})

