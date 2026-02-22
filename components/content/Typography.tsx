import React from 'react';

interface HeadingProps {
  level: 1 | 2 | 3 | 4 | 5 | 6;
  children: React.ReactNode;
  className?: string;
}

export const Heading: React.FC<HeadingProps> = ({
  level,
  children,
  className = '',
}) => {
  const Tag = `h${level}` as const;
  const sizes = {
    1: 'text-5xl tracking-tighter',      // 52px, -1px letter-spacing
    2: 'text-4xl tracking-tight',        // 36px, -0.5px letter-spacing
    3: 'text-3xl tracking-tight',        // 28px, -0.5px letter-spacing
    4: 'text-2xl tracking-normal',       // 24px
    5: 'text-xl tracking-normal',        // 20px
    6: 'text-lg tracking-wide',          // 18px
  };

  return (
    <Tag className={`font-display font-bold text-charcoal ${sizes[level]} ${className}`}>
      {children}
    </Tag>
  );
};

interface ParagraphProps {
  children: React.ReactNode;
  className?: string;
  size?: 'sm' | 'base' | 'lg';
}

export const Paragraph: React.FC<ParagraphProps> = ({
  children,
  className = '',
  size = 'base',
}) => {
  const sizes = {
    sm: 'text-sm leading-snug',      // 14px, tight line height
    base: 'text-base leading-relaxed',   // 16px, 1.6 line height (optimal)
    lg: 'text-lg leading-relaxed',   // 18px, 1.6 line height
  };

  return (
    <p className={`font-body text-charcoal ${sizes[size]} ${className}`}>
      {children}
    </p>
  );
};
