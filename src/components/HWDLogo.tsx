import React from 'react';

interface HWDLogoProps {
  variant?: 'header' | 'seal' | 'light';
  className?: string;
}

export const HWDLogo: React.FC<HWDLogoProps> = ({ variant = 'header', className = '' }) => {
  if (variant === 'seal') {
    return (
      <div className={`inline-flex items-center gap-3 ${className}`}>
        <svg
          width="40"
          height="40"
          viewBox="0 0 44 44"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
          className="shrink-0"
        >
          <rect x="1.5" y="1.5" width="41" height="41" stroke="currentColor" strokeWidth="1" />
          <rect x="6.5" y="6.5" width="31" height="31" stroke="#9E7E52" strokeWidth="0.9" />
          <path d="M14 14V30M30 14V30M14 22H30" stroke="currentColor" strokeWidth="1.25" />
          <circle cx="22" cy="22" r="2.2" fill="#9E7E52" />
        </svg>
        <div className="leading-tight">
          <div className="font-serif text-base tracking-wide font-medium">Huge World of Design</div>
          <div className="font-mono text-[10px] tracking-widest uppercase text-[#9E7E52]">
            HWD · Architectural Stamp
          </div>
        </div>
      </div>
    );
  }

  const isLight = variant === 'light';

  return (
    <span className={`inline-flex items-center gap-2 sm:gap-3 min-w-0 max-w-full ${className}`}>
      <svg
        width="30"
        height="30"
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="w-6 h-6 sm:w-[30px] sm:h-[30px] shrink-0"
      >
        <rect
          x="1.5"
          y="1.5"
          width="37"
          height="37"
          stroke={isLight ? '#F8F6F1' : '#1E1A16'}
          strokeWidth="1.2"
        />
        <path
          d="M11 11V29M29 11V29M11 20H29"
          stroke={isLight ? '#F8F6F1' : '#1E1A16'}
          strokeWidth="1.3"
        />
        <rect x="17.5" y="17.5" width="5" height="5" fill="#9E7E52" />
      </svg>
      <span
        className={`font-serif text-[15px] sm:text-lg md:text-xl tracking-tight font-medium truncate ${
          isLight ? 'text-[#F8F6F1]' : 'text-[#1E1A16]'
        }`}
      >
        Huge World of Design
      </span>
    </span>
  );
};
