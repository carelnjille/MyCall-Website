import React from 'react';

interface SectionHeadingProps {
  eyebrow: string;
  title?: string;
  subtitle?: string;
  theme?: 'light' | 'dark';
  align?: 'left' | 'center';
  className?: string;
  titleAs?: 'h1' | 'h2' | 'h3';
}

export function SectionHeading({
  eyebrow,
  title,
  subtitle,
  theme = 'light',
  align = 'left',
  className = '',
  titleAs = 'h2',
}: SectionHeadingProps) {
  const HeadingTag = titleAs;
  const isDark = theme === 'dark';

  return (
    <div
      className={`${align === 'center' ? 'text-center mx-auto max-w-3xl' : 'max-w-3xl'} ${className}`}
    >
      <p
        className={`inline-flex items-center gap-2 text-xs sm:text-sm font-semibold uppercase tracking-[0.14em] ${
          isDark ? 'text-white/90' : 'text-[#0B0B0F]'
        }`}
      >
        <span aria-hidden="true" className="text-[#FF5A36] text-base leading-none font-bold">
          ⌝
        </span>
        <span>{eyebrow}</span>
      </p>

      {title ? (
        <HeadingTag
          className={`mt-3 text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight leading-[1.08] ${
            isDark ? 'text-white' : 'text-[#0B0B0F]'
          }`}
        >
          {title}
        </HeadingTag>
      ) : null}

      {subtitle ? (
        <p
          className={`mt-4 text-base sm:text-lg leading-relaxed ${
            isDark ? 'text-gray-300' : 'text-[#6B7280]'
          }`}
        >
          {subtitle}
        </p>
      ) : null}
    </div>
  );
}
