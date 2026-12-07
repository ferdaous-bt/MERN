import { createSlice } from '@reduxjs/toolkit';

const uiSlice = createSlice({
  name: 'ui',
  initialState: { message: '', visible: false },
  reducers: {
    showToast: (_, action) => ({ message: action.payload, visible: true }),
    hideToast: () => ({ message: '', visible: false }),
  },
});
export const { showToast, hideToast } = uiSlice.actions;
export default uiSlice.reducer;
