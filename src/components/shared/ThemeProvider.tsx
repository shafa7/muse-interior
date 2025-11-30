// /src/components/shared/ThemeProvider.tsx
'use client';

import { ReactNode, useEffect } from 'react';
import { useAppSelector } from './ReduxProvider';

interface ThemeProviderProps {
  children: ReactNode;
}

const ThemeProvider = ({ children }: ThemeProviderProps) => {
  // Read the current mode from the Redux store
  const themeMode = useAppSelector((state) => state.theme.mode);

  useEffect(() => {
    const root = window.document.documentElement;

    // Remove old theme classes (if any)
    root.classList.remove('light', 'dark');

    // Add the current theme class based on Redux state
    root.classList.add(themeMode);
  }, [themeMode]);

  // The provider itself renders the children, relying on the class added to <html>
  return <div className="min-h-screen transition-colors duration-300">{children}</div>;
};

export default ThemeProvider;