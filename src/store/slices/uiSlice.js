import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  modalVisible: false,
  pendingProduct: null,
};

const uiSlice = createSlice({
  name: "ui",
  initialState,
  reducers: {
    openModal: (state, action) => {},
    closeModal: (state, action) => {},
    clearPendingProduct: (state, action) => {},
  },
});

export const { openModal, closeModal, clearPendingProduct } = uiSlice.actions;

export default uiSlice.reducer;
