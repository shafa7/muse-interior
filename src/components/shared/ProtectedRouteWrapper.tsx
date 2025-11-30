// /src/components/shared/ProtectedRouteWrapper.tsx
'use client';

import { useAppSelector } from './ReduxProvider';
import Link from 'next/link';
import { Lock } from 'lucide-react';
import Button from '../ui/Button';

interface ProtectedRouteWrapperProps {
  children: React.ReactNode;
  featureName: string;
}

const ProtectedRouteWrapper = ({ children, featureName }: ProtectedRouteWrapperProps) => {
  const isLoggedIn = useAppSelector((state) => state.auth.isLoggedIn);

  if (!isLoggedIn) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[50vh] p-8 bg-card-light dark:bg-card-dark rounded-xl shadow-lg border border-primary/20 max-w-lg mx-auto my-12">
        <Lock className="h-12 w-12 text-primary mb-4" />
        <h2 className="text-3xl font-serif font-bold mb-3 text-text-light dark:text-text-dark">
          Access Restricted
        </h2>
        <p className="text-center text-lg mb-6 text-gray-600 dark:text-gray-400">
          Please **log in** to access the **{featureName}** feature.
        </p>
        <Button variant="primary" asChild>
          <Link href="/login">Go to Login / Register</Link>
        </Button>
      </div>
    );
  }

  return <>{children}</>;
};

export default ProtectedRouteWrapper;