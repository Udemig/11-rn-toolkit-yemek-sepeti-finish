// Store kurulum
import { configureStore } from "@reduxjs/toolkit";
import cartReducer from "./slices/cartSlice";
import orderReducer from "./slices/orderSlice";
import restaurantReducer from "./slices/restaurantSlice";
import uiReducer from "./slices/uiSlice";

const store = configureStore({
  reducer: {
    restaurant: restaurantReducer,
    cart: cartReducer,
    order: orderReducer,
    ui: uiReducer,
  },
});

export default store;
