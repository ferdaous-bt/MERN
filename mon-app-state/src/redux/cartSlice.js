import { createSlice } from '@reduxjs/toolkit';

function totals(items) {
  return {
    totalCount: items.reduce((sum, item) => sum + item.quantity, 0),
    totalPrice: items.reduce((sum, item) => sum + item.price * item.quantity, 0),
  };
}

function recalculateTotals(state) {
  Object.assign(state, totals(state.items));
  localStorage.setItem('techstore_cart', JSON.stringify(state.items));
}

const items = JSON.parse(localStorage.getItem('techstore_cart')) || [];
const cartSlice = createSlice({
  name: 'cart',
  initialState: { items, ...totals(items), discountPercent: 0 },
  reducers: {
    addItem(state, { payload: product }) {
      const item = state.items.find(item => item.id === product.id);
      if (item) item.quantity += 1;
      else state.items.push({ ...product, quantity: 1 });
      recalculateTotals(state);
    },
    removeItem(state, { payload: id }) {
      const item = state.items.find(item => item.id === id);
      if (!item) return;
      item.quantity -= 1;
      if (!item.quantity) state.items = state.items.filter(item => item.id !== id);
      recalculateTotals(state);
    },
    clearCart(state) {
      state.items = [];
      state.discountPercent = 0;
      recalculateTotals(state);
    },
    applyPromoCode(state, { payload: code }) {
      state.discountPercent = code === 'POLY2027' ? 20 : 0;
    },
  },
});

export const { addItem, removeItem, clearCart, applyPromoCode } = cartSlice.actions;
export default cartSlice.reducer;
