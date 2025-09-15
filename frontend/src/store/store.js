import { configureStore } from '@reduxjs/toolkit'
import cartReducer from './cartSlice.js';
import notificationReducer from './notificationSlice.js';
import productsReducer from './productsSlice.js';
import userReducer from './userSlice.js';

const initialState = {
    cart: {
        items: [],
        totalQuantity: 0,
        totalAmount: 0,
        changed: false
    },
    notification: {
        exception: null,
        notification: null
    },
    products: {
        items: [],
        status: 'idle',
        error: null
    },
    user: {
        session: null,
        account: {},
        favorite: [],
        isLoggedIn: false,
        userInfo: null,
        token: null,
        status: 'idle',
        error: null
    }
}


const store = configureStore ({
    reducer: {cart: cartReducer,
    notification: notificationReducer,
    products: productsReducer,
    user: userReducer
},
    preloadedState: initialState
})

export default store

