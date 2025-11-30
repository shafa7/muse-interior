// /src/redux/store.ts
import { configureStore } from '@reduxjs/toolkit';
import authReducer from './features/authSlice';
import designReducer from './features/designSlice';
import themeReducer from './features/themeSlice';

export const store = configureStore({
  reducer: {
    auth: authReducer,
    design: designReducer,
    theme: themeReducer,
  },
  // Ensure Redux DevTools are enabled in development
  devTools: process.env.NODE_ENV !== 'production',
});

// Define types for RootState and AppDispatch for use in components
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;