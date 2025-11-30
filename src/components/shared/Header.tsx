// /src/components/shared/Header.tsx
'use client';

import Link from 'next/link';
import { useState } from 'react';
import { Menu, X, User, LogOut } from 'lucide-react';
import ThemeToggle from './ThemeToggle';
import Button from '../ui/Button';
import { useAppDispatch, useAppSelector } from './ReduxProvider';
import { logout } from '@/redux/features/authSlice';

const navItems = [
  { name: 'Projects', href: '/projects' },
  { name: 'Services', href: '/#services' }, // Anchor link on landing page
  { name: 'Quote', href: '/quote', protected: true },
  { name: 'Favorites', href: '/favorites', protected: true },
];

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const dispatch = useAppDispatch();
  const isLoggedIn = useAppSelector((state) => state.auth.isLoggedIn);

  const handleLogout = () => {
    dispatch(logout());
    setIsMenuOpen(false);
    // Note: Favorites will remain until we explicitly clear them (optional)
  };

  const MobileMenu = () => (
    <div className="absolute top-full left-0 w-full bg-bg-light dark:bg-bg-dark shadow-xl md:hidden z-20 p-4 border-t border-gray-200 dark:border-gray-700">
      <nav className="flex flex-col space-y-3">
        {navItems.map((item) => {
          // Hide protected links if not logged in
          if (item.protected && !isLoggedIn) return null;
          
          return (
            <Link key={item.name} href={item.href} onClick={() => setIsMenuOpen(false)} className="py-2 text-lg font-serif hover:text-primary transition-colors">
              {item.name}
            </Link>
          );
        })}
      </nav>
      <div className="mt-6 pt-4 border-t border-gray-200 dark:border-gray-700">
        {isLoggedIn ? (
          <Button variant="secondary" onClick={handleLogout} fullWidth>
            <LogOut className="inline h-5 w-5 mr-2" />
            Logout
          </Button>
        ) : (
          <Button variant="primary" onClick={() => setIsMenuOpen(false)} fullWidth asChild>
            <Link href="/login">Login / Register</Link>
          </Button>
        )}
      </div>
    </div>
  );

  return (
    <header className="sticky top-0 z-30 bg-bg-light dark:bg-bg-dark shadow-md dark:shadow-lg backdrop-blur-sm bg-opacity-95 dark:bg-opacity-95">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center h-20">
        {/* Logo/Home Link */}
        <Link href="/" className="text-4xl font-serif font-extrabold tracking-tight text-primary">
          MUSE
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden md:flex items-center space-x-6">
          {navItems.map((item) => {
             if (item.protected && !isLoggedIn) return null;
             return (
               <Link key={item.name} href={item.href} className="text-base font-medium hover:text-primary transition-colors">
                 {item.name}
               </Link>
             );
          })}
        </nav>

        {/* Right Section: Auth & Theme */}
        <div className="flex items-center space-x-4">
          <ThemeToggle />

          {/* Desktop Auth */}
          <div className="hidden md:block">
            {isLoggedIn ? (
              <Button variant="ghost" onClick={handleLogout} className="group flex items-center">
                <User className="h-5 w-5 mr-2 text-text-light dark:text-text-dark group-hover:text-primary transition-colors" />
                Logout
              </Button>
            ) : (
              <Button variant="secondary" asChild>
                <Link href="/login">Login</Link>
              </Button>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Open menu"
          >
            {isMenuOpen ? <X className="h-7 w-7" /> : <Menu className="h-7 w-7" />}
          </button>
        </div>
      </div>
      {/* Mobile Menu Dropdown */}
      {isMenuOpen && <MobileMenu />}
    </header>
  );
};

export default Header;