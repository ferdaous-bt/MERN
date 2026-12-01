import { createSlice } from '@reduxjs/toolkit';

const cartSlice = createSlice({
  name: 'cart',
  initialState: { items: [] },
  reducers: {
    addItem(state, { payload: product }) {
      const item = state.items.find(item => item.id === product.id);
      if (item) item.quantity += 1;
      else state.items.push({ ...product, quantity: 1 });
    },
    removeOne(state, { payload: id }) {
      const item = state.items.find(item => item.id === id);
      if (!item) return;
      item.quantity -= 1;
      if (!item.quantity) state.items = state.items.filter(item => item.id !== id);
    },
    clearCart(state) {
      state.items = [];
    },
  },
});

export const { addItem, removeOne, clearCart } = cartSlice.actions;
export default cartSlice.reducer;
