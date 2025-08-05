import React from 'react';
import { X } from 'lucide-react';

interface InputWithClearProps {
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  placeholder?: string;
  autoComplete?: string;
  className?: string;
  onFocus?: () => void;
  onBlur?: () => void;
}

export default function InputWithClear({ value, onChange, placeholder, autoComplete, className = "", onFocus, onBlur }: InputWithClearProps) {
  const handleClear = () => {
    const event = {
      target: { value: '' }
    } as React.ChangeEvent<HTMLInputElement>;
    onChange(event);
  };

  return (
    <div className="relative">
      <input
        type="text"
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        autoComplete={autoComplete}
        onFocus={onFocus}
        onBlur={onBlur}
        className={`w-full px-4 py-3 border-2 border-gray-200 rounded-lg text-base focus:outline-none outline-none pr-10 placeholder:text-xs bg-white/70 backdrop-blur-sm ${className}`}
      />
      {value && (
        <button
          type="button"
          onClick={handleClear}
          className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
        >
          <X size={16} />
        </button>
      )}
    </div>
  );
} 