// /src/components/ui/Button.tsx (FINAL REFINED FIX)
'use client';

import { ButtonHTMLAttributes, forwardRef, isValidElement, cloneElement, ReactElement } from 'react';
import clsx from 'clsx';
import { Url } from 'next/dist/shared/lib/router/router'; // Import standard Next.js types for Link compatibility

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost';
  fullWidth?: boolean;
  asChild?: boolean;
  href?: string | Url; // Added for convenience when using with Link
}

// Define the expected props for an element we intend to clone and style
type ElementProps = {
    className?: string;
    ref?: any;
    onClick?: React.MouseEventHandler<HTMLAnchorElement | HTMLButtonElement>;
    // Add other common props expected on the child (like 'href' if it's a Link)
    href?: string | Url;
    [key: string]: any; // Allow any other prop
};

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    { children, variant = 'primary', fullWidth = false, asChild, className, ...props },
    ref
  ) => {
    const baseClasses = 'px-6 py-3 rounded-lg font-semibold transition-all duration-300 text-center';

    const variantClasses = {
      primary: 'bg-primary text-white hover:bg-accent hover:text-bg-dark disabled:bg-opacity-50',
      secondary: 'bg-transparent border border-primary text-primary hover:bg-primary hover:text-white disabled:opacity-50',
      ghost: 'bg-transparent text-text-light dark:text-text-dark hover:text-primary dark:hover:text-accent',
    };

    const combinedClasses = clsx(
      baseClasses,
      variantClasses[variant],
      fullWidth ? 'w-full' : 'inline-block',
      className
    );
    
    // --- asChild Logic ---
    if (asChild && isValidElement(children)) {
        // Cast the children to ReactElement with our defined ElementProps
        const childElement = children as ReactElement<ElementProps>;
        
        // Clone the element, merging the classes and passing the ref and other props
        return cloneElement(childElement, {
            // Merges the component's classes with the child's existing classes
            className: clsx(combinedClasses, childElement.props.className),
            ref, 
            ...props 
        });
    }
    
    // Default: Render as a standard button
    return (
      <button
        ref={ref}
        className={combinedClasses}
        {...props}
      >
        {children}
      </button>
    );
  }
);

Button.displayName = 'Button';

export default Button;