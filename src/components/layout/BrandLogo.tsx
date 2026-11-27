import React from 'react';

interface BrandLogoProps {
  darkText?: boolean;
  size?: 'sm' | 'md' | 'lg';
}

export function BrandLogo({ darkText = true, size = 'md' }: BrandLogoProps) {
  const boxSize =
    size === 'sm' ? 'h-9 w-9' : size === 'lg' ? 'h-14 w-14' : 'h-11 w-11';

  return (
    <div className="group flex items-center gap-3">
      <div
        className={`${boxSize} shrink-0 overflow-hidden rounded-xl bg-white p-1 shadow-sm ring-1 ring-slate-200/90 transition-transform duration-300 group-hover:scale-105`}
      >
        <img
          src="/images/urbanpower-logo.jpg"
          alt="Urban Power Logo"
          className="h-full w-full object-contain"
        />
      </div>
      <div className="leading-tight">
        <span
          className={`font-heading text-lg font-extrabold tracking-tight ${
            darkText ? 'text-slate-900' : 'text-white'
          }`}
        >
          <span className="text-sky-600">Urban</span>
          <span className="text-orange-600">Power</span>
        </span>
        <span
          className={`block text-[10px] font-semibold uppercase tracking-wider ${
            darkText ? 'text-slate-500' : 'text-slate-400'
          }`}
        >
          Home & Local Services
        </span>
      </div>
    </div>
  );
}
