import { createSlice } from "@reduxjs/toolkit";

const orderSlice = createSlice({
  name: "orders",
  initialState: {
    orders: [],
  },
  reducers: {
    placeOrder: (state, action) => {
      state.orders.push({
        id: Date.now(),
        items: action.payload,
        date: new Date().toLocaleDateString(),
        status: "Placed",
      });
    },
  },
});

export const { placeOrder } = orderSlice.actions;
export default orderSlice.reducer;
