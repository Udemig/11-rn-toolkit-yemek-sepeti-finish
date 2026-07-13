import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  currentOrder: null,
};

const orderSlice = createSlice({
  name: "order",
  initialState,
  reducers: {
    createOrder: (state, action) => {},
    clearCurrentOrder: (state, action) => {},
  },
});

export const { createOrder, clearCurrentOrder } = orderSlice.actions;

export default orderSlice.reducer;
