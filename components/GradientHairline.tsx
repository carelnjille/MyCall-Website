import React from 'react';

interface GradientHairlineProps {
  theme?: 'light' | 'dark';
  className?: string;
}

export function GradientHairline({ theme = 'light', className = '' }: GradientHairlineProps) {
  const gradient =
    theme === 'dark'
      ? 'linear-gradient(90deg, transparent 0%, rgba(255, 255, 255, 0.28) 50%, transparent 100%)'
      : 'linear-gradient(90deg, transparent 0%, rgba(11, 11, 15, 0.24) 50%, transparent 100%)';

  return (
    <div className={`w-full px-4 sm:px-6 lg:px-8 py-3 ${className}`} role="separator">
      <div className="mx-auto max-w-6xl w-full" style={{ height: '1.5px', background: gradient }} />
    </div>
  );
}
