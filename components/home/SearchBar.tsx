import React from 'react';
import { useTheme } from '@/theme/ThemeProvider';

const SearchBar: React.FC = () => {
  const { theme } = useTheme();
  return (
    <div className="px-4 mb-6">
      <div className="relative">
        <input
          type="text"
          placeholder="Search games..."
          className="w-full px-4 py-3 pl-12 bg-white border border-gray-200 rounded-xl shadow-[0_18px_42px_-16px_rgba(0,0,0,.65)]-sm focus:outline-none focus:ring-2  focus:border-transparent"
        />
        <svg
          className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
          />
        </svg>
        <button className="absolute right-2 top-1/2 transform -translate-y-1/2 text-white p-2 rounded-lg hover:opacity-80 transition-colors" style={{ backgroundColor: 'var(--theme-primary)' }}>
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.293A1 1 0 013 6.586V4z" />
          </svg>
        </button>
      </div>
    </div>
  );
};

export default SearchBar; 