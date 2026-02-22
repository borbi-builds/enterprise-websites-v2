import React from 'react';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  children: React.ReactNode;
}

export const Button: React.FC<ButtonProps> = ({
  variant = 'primary',
  size = 'md',
  className = '',
  children,
  ...props
}) => {
  const baseStyles = 'font-display font-semibold tracking-wide transition-all duration-200 cursor-pointer focus:outline-2 focus:outline-offset-2 rounded-lg';
  
  const variants = {
    primary: 'bg-purple text-ivory hover:bg-navy hover:shadow-xl hover:-translate-y-0.5 active:bg-charcoal shadow-md',
    secondary: 'bg-navy text-ivory hover:bg-purple hover:shadow-xl hover:-translate-y-0.5 active:bg-charcoal shadow-md',
    ghost: 'bg-transparent text-navy border-2 border-navy hover:bg-navy hover:text-ivory hover:shadow-lg hover:-translate-y-0.5 active:bg-charcoal',
  };

  const sizes = {
    sm: 'px-4 py-2 text-sm',
    md: 'px-6 py-2.5 text-base',
    lg: 'px-8 py-3 text-lg',
  };

  return (
    <button
      className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};
