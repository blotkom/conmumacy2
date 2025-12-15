import React from 'react';

export const Logo: React.FC<{ className?: string }> = ({ className = "" }) => {
  return (
    <div className={`font-sans tracking-tighter flex items-center ${className}`}>
        {/* Professional Typographic Logo */}
        <span className="font-bold text-2xl tracking-[-0.05em] text-black">
            Compumacy
        </span>
        <span className="w-1.5 h-1.5 bg-black rounded-full ml-1 mt-1 animate-pulse"></span>
    </div>
  );
};
