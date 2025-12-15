import React, { useEffect, useRef } from 'react';
import { SearchIcon, CloseIcon, ArrowRightIcon } from './Icons';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const SearchModal: React.FC<SearchModalProps> = ({ isOpen, onClose }) => {
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      // Focus input after animation
      setTimeout(() => inputRef.current?.focus(), 100);
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[60] bg-white animate-in fade-in duration-200">
      <div className="max-w-4xl mx-auto px-4 md:px-6 pt-6">
        <div className="flex items-center justify-between mb-8">
          <div className="flex-1 relative">
             <SearchIcon />
             <input 
                ref={inputRef}
                type="text" 
                placeholder="Search Compumacy..." 
                className="w-full text-2xl md:text-3xl font-medium placeholder:text-gray-300 border-none focus:ring-0 pl-10 pr-4 py-2 outline-none"
             />
          </div>
          <button 
            onClick={onClose} 
            className="p-2 hover:bg-gray-100 rounded-full transition-colors ml-4"
          >
            <CloseIcon />
          </button>
        </div>

        <div className="border-t border-gray-100 pt-8">
            <h3 className="text-xs font-semibold text-gray-500 uppercase mb-4 tracking-wider">Suggested Searches</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                {['GPT-5 Capabilities', 'Compumacy Chat', 'API Documentation', 'Safety Guidelines', 'Careers', 'Sora Video Generation'].map((term) => (
                    <button key={term} className="flex items-center justify-between p-4 hover:bg-gray-50 rounded-lg text-left group transition-colors">
                        <span className="text-lg font-medium">{term}</span>
                        <span className="text-gray-300 group-hover:text-black transition-colors">
                            <ArrowRightIcon />
                        </span>
                    </button>
                ))}
            </div>
        </div>
      </div>
    </div>
  );
};
