import {createAsyncThunk, createSlice} from "@reduxjs/toolkit"
import axios from "axios"

export const FetchApi = createAsyncThunk(
    "productFetch",
    async()=>{
        const res = await axios.get("https://fakestoreapi.com/products")
        return res.data
    }
)

const productSlice = createSlice({
    name : "Product/ProductSLice",
    initialState : {
        items : [],
        status : "idle"
    },
    reducers : {},
    extraReducers : (builder)=>{
        builder.addCase(FetchApi.pending , (state , action)=>{
            state.status = "Loading"
        }),
        builder.addCase(FetchApi.rejected , (state , action)=>{
            state.items = action.error
            state.status = "Failed"
        }),
                builder.addCase(FetchApi.fulfilled , (state , action)=>{
            state.items = action.payload,
            state.status = "success"
        })
    }
})

export default productSlice.reducer;