import { configureStore } from "@reduxjs/toolkit";
import cartReducer from './slice-item'

const store=configureStore({
    reducer:{
        cart:cartReducer
    }
}) 
export default store   