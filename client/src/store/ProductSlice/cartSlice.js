import { createSlice } from "@reduxjs/toolkit";

export const cartSlice = createSlice({
    name : "CartSlice",
    initialState : {
        isCartOpen : false,
        cartItems : [],
    },
    reducers : {
        toggleCart(state, action){
            state.isCartOpen = !state.isCartOpen
        },
        addItem(state , action){
            const existsItem = state.cartItems.find((item) => {
                return item.id === action.payload.id
            })

            if(existsItem){
                existsItem.quantity += 1
            }else{
                state.cartItems.push({ ...action.payload , quantity : 1});
            };
        },
        removeItem(state , action){
            const existsItem = state.cartItems.find((item)=>{
                return item.id === action.payload.id
            })

            if(!existsItem) return

            if(existsItem.quantity > 1){
                existsItem.quantity -= 1
            }else{
               state.cartItems =  state.cartItems.filter((item)=>{
                    return item.id !== action.payload.id
                })
            }
        },
        claerAll(state , action){
            state.cartItems = []
        }
    }
});

export const {toggleCart , addItem , removeItem , claerAll} = cartSlice.actions;

export default cartSlice;