// src/store/productsSlice.js
import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  favorite: []
};

const productsSlice = createSlice({
  name: 'products',
  initialState,
  reducers: {
    addFavorite(state, action) {
      state.favorite.push(action.payload);
    },
    removeFavorite(state, action) {
      state.favorite = state.favorite.filter(id => id !== action.payload);
    }
    // Add more reducers if needed (e.g., setProducts, fetchProducts, etc.)
  }
});

export const { addFavorite, removeFavorite } = productsSlice.actions;
export default productsSlice.reducer;