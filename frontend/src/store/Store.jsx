// store/index.js
import { configureStore } from '@reduxjs/toolkit';
import AuthReducer from '../features/authSlice'

export const store = configureStore({
  reducer: {
		Auth : AuthReducer,
  },
});

export default store;