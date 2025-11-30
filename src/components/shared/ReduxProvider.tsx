// /src/components/shared/ReduxProvider.tsx
'use client';

import { Provider } from 'react-redux';
import { store } from '@/redux/store';
import { ReactNode } from 'react';

// Use a custom hook for typed dispatch and selector
import { AppDispatch, RootState } from '@/redux/store';
import { useDispatch, useSelector, TypedUseSelectorHook } from 'react-redux';

// Export these hooks for use throughout the application
export const useAppDispatch = () => useDispatch<AppDispatch>();
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;


interface ReduxProviderProps {
  children: ReactNode;
}

const ReduxProvider = ({ children }: ReduxProviderProps) => {
  return <Provider store={store}>{children}</Provider>;
};

export default ReduxProvider;