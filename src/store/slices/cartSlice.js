import { createSlice } from "@reduxjs/toolkit";

// Slice:
// Klasik redux'ta ayrı ayrı yazdığımız: Reducer, Action Type, Action Fonksiyonlarını tek bir noktada tanımlamaya yarar
const initialState = {
  items: [],
  restaurantId: null,
};

const cartSlice = createSlice({
  name: "cart",
  initialState,
  reducers: {
    addToCart: (state, action) => {},
    removeFromCart: (state, action) => {},
    increaseQuantity: (state, action) => {},
    decreaseQuantity: (state, action) => {},
    clearCart: (state, action) => {},
  },
});

export const { addToCart, removeFromCart, increaseQuantity, decreaseQuantity, clearCart } =
  cartSlice.actions;

export default cartSlice.reducer;
