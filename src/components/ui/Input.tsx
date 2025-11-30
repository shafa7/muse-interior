// /src/components/ui/Input.tsx
import { InputHTMLAttributes } from 'react';
import clsx from 'clsx';

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string;
}

const Input = ({ label, error, className, ...props }: InputProps) => {
  return (
    <div className="space-y-1 w-full">
      <label htmlFor={props.id} className="block text-sm font-medium">
        {label}
      </label>
      <input
        className={clsx(
          'w-full px-4 py-2 border rounded-md focus:ring-1 transition-colors duration-200',
          'bg-card-light dark:bg-card-dark text-text-light dark:text-text-dark',
          error 
            ? 'border-red-500 focus:border-red-500 focus:ring-red-500' 
            : 'border-gray-300 dark:border-gray-700 focus:border-primary focus:ring-primary',
          className
        )}
        {...props}
      />
      {error && <p className="text-sm text-red-500 mt-1">{error}</p>}
    </div>
  );
};

export default Input;