'use client';

import React, { useState, useEffect } from 'react';
import { Search, ChevronDown } from 'lucide-react';

interface Provider {
  id: string;
  name: string;
  logo?: string;
}

interface GameFiltersProps {
  providers: Provider[];
  selectedProviders: string[];
  onProviderChange: (providers: string[]) => void;
  sortBy: string;
  onSortChange: (sort: string) => void;
  searchQuery: string;
  onSearchChange: (query: string) => void;
}

const sortOptions = [
  { value: 'popularity', label: 'Popularity' },
  { value: 'newest', label: 'Newest' },
  { value: 'name', label: 'Name A-Z' },
  { value: 'rating', label: 'Rating' },
];

export default function GameFilters({
  providers,
  selectedProviders,
  onProviderChange,
  sortBy,
  onSortChange,
  searchQuery,
  onSearchChange,
}: GameFiltersProps) {
  const [isProviderOpen, setIsProviderOpen] = useState(false);
  const [isSortOpen, setIsSortOpen] = useState(false);

  const handleProviderToggle = (providerId: string) => {
    if (selectedProviders.includes(providerId)) {
      onProviderChange(selectedProviders.filter(id => id !== providerId));
    } else {
      onProviderChange([...selectedProviders, providerId]);
    }
  };

  const handleSelectAll = () => {
    if (selectedProviders.length === providers.length) {
      onProviderChange([]);
    } else {
      onProviderChange(providers.map(p => p.id));
    }
  };

  const selectedProvidersText = selectedProviders.length === 0 
    ? 'All Game Providers' 
    : selectedProviders.length === providers.length
    ? 'All Game Providers'
    : `${selectedProviders.length} Providers`;

  const selectedSortText = sortOptions.find(option => option.value === sortBy)?.label || 'Popularity';

  return (
    <div className="px-4 py-4 bg-white border-b border-gray-100">
      {/* 页面标题 + 筛选按钮 */}
      <div className="flex items-center justify-between mb-4">
        <h1 className="text-2xl font-bold text-gray-900">Casino Games</h1>
        <button className="p-2 rounded-lg bg-gray-100 hover:bg-gray-200 transition-colors">
          <Filter className="w-5 h-5 text-gray-600" />
        </button>
      </div>

      {/* 搜索栏 */}
      <div className="relative mb-4">
        <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
        <input
          type="text"
          placeholder="Search games..."
          value={searchQuery}
          onChange={(e) => onSearchChange(e.target.value)}
          className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-lg focus:outline-none focus:ring-2  focus:border-transparent"
        />
      </div>

      {/* 筛选选项 */}
      <div className="flex gap-3">
        {/* 厂商筛选下拉 */}
        <div className="flex-1 relative">
          <button
            onClick={() => setIsProviderOpen(!isProviderOpen)}
            className="w-full p-3 border border-gray-200 rounded-lg flex items-center justify-between bg-white hover:bg-gray-50 transition-colors"
          >
            <span className="text-sm text-gray-700 truncate">{selectedProvidersText}</span>
            <ChevronDown className={`w-4 h-4 text-gray-400 transition-transform ${isProviderOpen ? 'rotate-180' : ''}`} />
          </button>
          
          {isProviderOpen && (
            <div className="absolute top-full left-0 right-0 bg-white border border-gray-200 rounded-lg shadow-[0_18px_42px_-16px_rgba(0,0,0,.65)] z-20 mt-1 max-h-60 overflow-y-auto">
              <div className="p-2 border-b border-gray-100">
                <label className="flex items-center p-2 hover:bg-gray-50 rounded cursor-pointer">
                  <input
                    type="checkbox"
                    checked={selectedProviders.length === providers.length}
                    onChange={handleSelectAll}
                    className="mr-3 w-4 h-4 rounded"
                  />
                  <span className="text-sm font-medium">All Providers</span>
                </label>
              </div>
              <div className="p-2">
                {providers.map((provider) => (
                  <label
                    key={provider.id}
                    className="flex items-center p-2 hover:bg-gray-50 rounded cursor-pointer"
                  >
                    <input
                      type="checkbox"
                      checked={selectedProviders.includes(provider.id)}
                      onChange={() => handleProviderToggle(provider.id)}
                      className="mr-3 w-4 h-4 rounded"
                    />
                    <span className="text-sm text-gray-700">{provider.name}</span>
                  </label>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* 排序下拉 */}
        <div className="relative">
          <button
            onClick={() => setIsSortOpen(!isSortOpen)}
            className="px-4 py-3 border border-gray-200 rounded-lg flex items-center justify-between bg-white hover:bg-gray-50 transition-colors min-w-[140px]"
          >
            <span className="text-sm text-gray-700">{selectedSortText}</span>
            <ChevronDown className={`w-4 h-4 text-gray-400 transition-transform ${isSortOpen ? 'rotate-180' : ''}`} />
          </button>
          
          {isSortOpen && (
            <div className="absolute top-full right-0 bg-white border border-gray-200 rounded-lg shadow-[0_18px_42px_-16px_rgba(0,0,0,.65)] z-20 mt-1 min-w-[140px]">
              {sortOptions.map((option) => (
                <button
                  key={option.value}
                  onClick={() => {
                    onSortChange(option.value);
                    setIsSortOpen(false);
                  }}
                  className={`w-full text-left px-4 py-2 text-sm hover:bg-gray-50 first:rounded-t-lg last:rounded-b-lg ${
                    sortBy === option.value ? 'bg-gray-100 text-gray-900' : 'text-gray-700'
                  }`}
                >
                  {option.label}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* 点击外部关闭下拉 */}
      {(isProviderOpen || isSortOpen) && (
        <div
          className="fixed inset-0 z-10"
          onClick={() => {
            setIsProviderOpen(false);
            setIsSortOpen(false);
          }}
        />
      )}
    </div>
  );
} 