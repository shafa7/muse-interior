// /src/components/forms/RegisterForm.tsx
'use client';

import { useState } from 'react';
import Input from '../ui/Input';
import Button from '../ui/Button';
import { useAppDispatch } from '../shared/ReduxProvider';
import { register } from '@/redux/features/authSlice';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

const RegisterForm = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const dispatch = useAppDispatch();
  const router = useRouter();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    // --- Validation: No empty fields allowed ---
    if (!name.trim() || !email.trim() || !password.trim()) {
      setError('All fields are required.');
      return;
    }

    // --- Dummy Registration Logic ---
    // Since there's no backend, all registrations are successful and immediately log the user in.
    dispatch(register({ name, email }));
    router.push('/'); // Redirect to home
  };

  return (
    <form onSubmit={handleSubmit} className="w-full max-w-md p-8 bg-card-light dark:bg-card-dark rounded-xl shadow-2xl space-y-6">
      <h2 className="text-3xl font-serif font-bold text-center text-primary">Register</h2>
      {error && <div className="p-3 bg-red-100 dark:bg-red-900 text-red-700 dark:text-red-300 rounded-md">{error}</div>}
      
      <Input
        id="name"
        label="Full Name"
        type="text"
        value={name}
        onChange={(e) => setName(e.target.value)}
        required
      />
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
        Sign Up
      </Button>

      <p className="text-center text-sm text-gray-600 dark:text-gray-400">
        Already have an account? <Link href="/login" className="text-primary hover:underline font-medium">Login here</Link>
      </p>
    </form>
  );
};

export default RegisterForm;