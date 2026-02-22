import React from 'react';

interface ContainerProps {
  children: React.ReactNode;
  className?: string;
  maxWidth?: 'sm' | 'md' | 'lg' | 'xl' | 'full';
}

export const Container: React.FC<ContainerProps> = ({
  children,
  className = '',
  maxWidth = 'lg',
}) => {
  const maxWidths = {
    sm: 'max-w-md',
    md: 'max-w-2xl',
    lg: 'max-w-5xl',
    xl: 'max-w-7xl',
    full: 'w-full',
  };

  return (
    <div className={`mx-auto px-6 sm:px-12 lg:px-16 ${maxWidths[maxWidth]} ${className}`}>
      {children}
    </div>
  );
};

interface CardProps {
  children: React.ReactNode;
  className?: string;
}

export const Card: React.FC<CardProps> = ({
  children,
  className = '',
}) => {
  return (
    <div className={`bg-white border border-charcoal rounded-lg p-8 shadow-sm hover:shadow-lg hover:border-purple transition-all duration-300 ${className}`}>
      {children}
    </div>
  );
};
