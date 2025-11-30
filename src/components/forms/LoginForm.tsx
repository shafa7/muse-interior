// /src/components/forms/LoginForm.tsx
'use client';

import { useState } from 'react';
import Input from '../ui/Input';
import Button from '../ui/Button';
import { useAppDispatch } from '../shared/ReduxProvider';
import { login } from '@/redux/features/authSlice';
import Link from 'next/link';
import { useRouter } from 'next/navigation'; // Use next/navigation for App Router

const LoginForm = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const dispatch = useAppDispatch();
  const router = useRouter();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    // --- Validation: No empty fields allowed ---
    if (!email.trim() || !password.trim()) {
      setError('Email and Password fields are required.');
      return;
    }
    
    // --- Dummy Authentication Logic ---
    // In a real app, this would be an API call. 
    // Here, we just check if they provided a dummy user/pass.
    if (email === 'user@muse.com' && password === 'password123') {
        dispatch(login({ name: 'Muse User', email }));
        router.push('/'); // Redirect to home on successful login
    } else {
        setError('Invalid email or password. Use user@muse.com / password123');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="w-full max-w-md p-8 bg-card-light dark:bg-card-dark rounded-xl shadow-2xl space-y-6">
      <h2 className="text-3xl font-serif font-bold text-center text-primary">Login</h2>
      {error && <div className="p-3 bg-red-100 dark:bg-red-900 text-red-700 dark:text-red-300 rounded-md">{error}</div>}
      
      <Input
        id="email"
        label="Email"
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        required
      />
      <Input
        id="password"
        label="Password"
        type="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        required
      />
      
      <Button type="submit" fullWidth>
        Sign In
      </Button>

      <p className="text-center text-sm text-gray-600 dark:text-gray-400">
        Don't have an account? <Link href="/register" className="text-primary hover:underline font-medium">Register here</Link>
      </p>
    </form>
  );
};

export default LoginForm;