import React from 'react';
import Image from 'next/image';

interface LogoProps {
  variant?: 'nexus' | 'wordmark' | 'symbol';
  size?: 'sm' | 'md' | 'lg' | 'xl';
  alt?: string;
  className?: string;
}

const logoSizes = {
  sm: { width: 40, height: 40 },
  md: { width: 60, height: 60 },
  lg: { width: 80, height: 80 },
  xl: { width: 120, height: 120 },
};

export const Logo: React.FC<LogoProps> = ({
  variant = 'nexus',
  size = 'md',
  alt = 'Borbi Enterprises Logo',
  className = '',
}) => {
  const { width, height } = logoSizes[size];
  
  return (
    <div className={`flex items-center justify-center ${className}`}>
      <svg
        width={width}
        height={height}
        viewBox="0 0 120 120"
        xmlns="http://www.w3.org/2000/svg"
        className="drop-shadow-sm"
        role="img"
        aria-label={alt}
      >
        {variant === 'nexus' && (
          <>
            <rect width="120" height="120" fill="#FAF8F5" rx="12" />
            
            <defs>
              <filter id="nexusShadow">
                <feDropShadow dx="0" dy="2" stdDeviation="3" floodOpacity="0.15"/>
              </filter>
            </defs>
            
            <polygon points="60,20 85,32 85,56 60,68 35,56 35,32" 
                     fill="none" 
                     stroke="#0D1B2A" 
                     strokeWidth="2.5" 
                     strokeLinecap="round" 
                     strokeLinejoin="round"
                     filter="url(#nexusShadow)"/>
            
            <polygon points="60,20 85,32 85,56 60,68 35,56 35,32" 
                     fill="#0D1B2A" 
                     opacity="0.08"/>
            
            <circle cx="60" cy="20" r="3" fill="#0D1B2A"/>
            <circle cx="85" cy="32" r="3" fill="#0D1B2A"/>
            <circle cx="85" cy="56" r="3" fill="#0D1B2A"/>
            <circle cx="60" cy="68" r="3" fill="#0D1B2A"/>
            <circle cx="35" cy="56" r="3" fill="#0D1B2A"/>
            <circle cx="35" cy="32" r="3" fill="#0D1B2A"/>
            
            <circle cx="60" cy="44" r="4" fill="#2D1B69"/>
            
            <line x1="60" y1="20" x2="60" y2="44" stroke="#2D1B69" strokeWidth="1.5" opacity="0.6" strokeLinecap="round"/>
            <line x1="85" y1="32" x2="60" y2="44" stroke="#2D1B69" strokeWidth="1.5" opacity="0.6" strokeLinecap="round"/>
            <line x1="85" y1="56" x2="60" y2="44" stroke="#2D1B69" strokeWidth="1.5" opacity="0.6" strokeLinecap="round"/>
            
            <line x1="40" y1="90" x2="80" y2="90" stroke="#2D1B69" strokeWidth="2" strokeLinecap="round" opacity="0.8"/>
          </>
        )}

        {variant === 'symbol' && (
          <>
            <rect width="120" height="120" fill="#FAF8F5" rx="12" />
            
            <defs>
              <linearGradient id="bGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#0D1B2A" stopOpacity="1" />
                <stop offset="100%" stopColor="#2D1B69" stopOpacity="1" />
              </linearGradient>
              
              <filter id="symbolShadow">
                <feDropShadow dx="0" dy="3" stdDeviation="4" floodOpacity="0.12"/>
              </filter>
            </defs>
            
            <path d="M 35 65 L 48 50 L 45 50 L 32 65 L 45 80 L 48 80 Z" 
                  fill="#0D1B2A" 
                  opacity="0.9"
                  filter="url(#symbolShadow)"/>
            
            <path d="M 85 65 L 72 50 L 75 50 L 88 65 L 75 80 L 72 80 Z" 
                  fill="#2D1B69" 
                  opacity="0.9"
                  filter="url(#symbolShadow)"/>
            
            <path d="M 60 35 L 55 50 L 58 50 L 60 68 L 62 50 L 65 50 Z" 
                  fill="url(#bGradient)" 
                  filter="url(#symbolShadow)"/>
            
            <circle cx="60" cy="60" r="38" fill="none" stroke="#2D1B69" strokeWidth="1.5" opacity="0.25" strokeDasharray="3,2"/>
            
            <circle cx="35" cy="50" r="2" fill="#0D1B2A" opacity="0.6"/>
            <circle cx="85" cy="50" r="2" fill="#2D1B69" opacity="0.6"/>
            <circle cx="60" cy="35" r="2" fill="#2D1B69" opacity="0.6"/>
          </>
        )}

        {variant === 'wordmark' && (
          <>
            <rect width="120" height="120" fill="#FAF8F5" />
            
            <text x="60" y="50" 
                  fontFamily="Georgia, serif" 
                  fontSize="42" 
                  fontWeight="700"
                  textAnchor="middle" 
                  fill="#1C1C1E"
                  letterSpacing="-1">BORBI</text>
            
            <line x1="30" y1="68" x2="90" y2="68" stroke="#2D1B69" strokeWidth="2" strokeLinecap="round"/>
          </>
        )}
      </svg>
    </div>
  );
};
