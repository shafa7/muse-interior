// /src/components/shared/ThemeToggle.tsx
'use client';

import { toggleTheme } from '@/redux/features/themeSlice';
import { useAppDispatch, useAppSelector } from './ReduxProvider';
import { Moon, Sun } from 'lucide-react'; // Example icons

const ThemeToggle = () => {
  const dispatch = useAppDispatch();
  const themeMode = useAppSelector((state) => state.theme.mode);

  const handleToggle = () => {
    dispatch(toggleTheme());
  };

  return (
    <button
      onClick={handleToggle}
      aria-label="Toggle theme"
      className="p-2 rounded-full transition-colors duration-300 hover:bg-card-light dark:hover:bg-card-dark text-text-light dark:text-text-dark"
    >
      {themeMode === 'dark' ? (
        <Sun className="h-6 w-6 text-accent" />
      ) : (
        <Moon className="h-6 w-6 text-primary" />
      )}
    </button>
  );
};

export default ThemeToggle;