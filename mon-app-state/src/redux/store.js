import { configureStore } from '@reduxjs/toolkit';
import cart from './cartSlice';

import ui from './uiSlice';

export const store = configureStore({ reducer: { cart, ui } });
