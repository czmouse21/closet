
import React from 'react';

interface HeaderProps {
  title: string;
  onBack?: () => void;
  onSearchClick?: () => void;
  onCartClick?: () => void;
  cartCount?: number;
}

export const Header: React.FC<HeaderProps> = ({ title, onBack, onSearchClick, onCartClick, cartCount = 0 }) => {
  return (
    <header className="sticky top-0 z-50 bg-white border-b border-gray-100 px-6 h-16 flex items-center justify-between">
      <div className="flex items-center gap-4">
        {onBack && (
          <button onClick={onBack} className="p-2 -ml-2 hover:bg-gray-50 rounded-full transition-colors">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M15 19l-7-7 7-7" />
            </svg>
          </button>
        )}
        <h1 className="text-base font-bold tracking-tight uppercase text-brand-orange">{title || "CLOSET"}</h1>
      </div>
      <div className="flex gap-1">
        <button 
          onClick={onSearchClick}
          className="p-2 hover:bg-gray-50 rounded-full transition-colors text-brand-dark"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
        </button>
        <button 
          onClick={onCartClick}
          className="p-2 hover:bg-gray-50 rounded-full transition-colors text-brand-dark relative"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
          </svg>
          {cartCount > 0 && (
            <span className="absolute top-1 right-1 bg-brand-orange text-white text-[9px] font-bold min-w-[16px] h-4 rounded-full flex items-center justify-center border-2 border-white px-0.5">
              {cartCount}
            </span>
          )}
        </button>
      </div>
    </header>
  );
};
