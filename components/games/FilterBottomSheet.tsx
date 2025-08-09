'use client';

import React, { useState, useEffect } from 'react';
import { X, ChevronDown, Check } from 'lucide-react';

interface FilterOption {
  value: string;
  label: string;
  icon?: string;
  description?: string;
}

interface FilterBottomSheetProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  options: FilterOption[];
  selectedValue: string;
  onSelect: (value: string) => void;
  type: 'time' | 'category';
}

export default function FilterBottomSheet({
  isOpen,
  onClose,
  title,
  options,
  selectedValue,
  onSelect,
  type
}: FilterBottomSheetProps) {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setIsVisible(true);
    } else {
      setTimeout(() => setIsVisible(false), 300);
    }
  }, [isOpen]);

  const handleSelect = (value: string) => {
    onSelect(value);
    onClose();
  };

  if (!isVisible) return null;

  return (
    <div className="fixed inset-0 z-50">
      {/* 背景遮罩 */}
      <div 
        className={`absolute inset-0 bg-black/60 backdrop-blur-sm transition-opacity duration-300 ${
          isOpen ? 'opacity-100' : 'opacity-0'
        }`}
        onClick={onClose}
      />
      
      {/* 底部弹窗 */}
      <div 
        className={`absolute bottom-0 left-0 right-0 bg-white dark:bg-gray-900 rounded-t-3xl shadow-[0_18px_42px_-16px_rgba(0,0,0,.65)]-2xl transition-transform duration-300 ${
          isOpen ? 'translate-y-0' : 'translate-y-full'
        }`}
      >
        {/* 拖拽指示器 */}
        <div className="flex justify-center pt-4 pb-3">
          <div className="w-16 h-2.5 bg-gray-300 dark:bg-gray-600 rounded-full" />
        </div>
        
                 {/* 标题栏 */}
         <div className="flex items-center justify-between px-4 sm:px-6 py-3 sm:py-4 border-b border-gray-100 dark:border-gray-800">
           <h3 className="text-base sm:text-lg lg:text-xl font-bold text-gray-900 dark:text-white">
             {title}
           </h3>
           <button
             onClick={onClose}
             className="p-2 sm:p-2.5 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 transition-all duration-200 hover:scale-105"
           >
             <X className="w-4 h-4 sm:w-5 sm:h-5 text-gray-500 dark:text-gray-400" />
           </button>
         </div>
         
         {/* 选项列表 */}
         <div className="max-h-80 sm:max-h-96 overflow-y-auto">
           {options.map((option, index) => (
             <button
               key={option.value}
               onClick={() => handleSelect(option.value)}
               className={`w-full flex items-center justify-between px-4 sm:px-6 py-3 sm:py-4 hover:bg-gradient-to-r hover:from-blue-50 hover:to-purple-50 dark:hover:from-blue-900/20 dark:hover:to-purple-900/20 transition-all duration-200 ${
                 selectedValue === option.value 
                   ? 'bg-gradient-to-r from-blue-50 to-purple-50 dark:from-blue-900/20 dark:to-purple-900/20 border-r-4 border-blue-500' 
                   : ''
               } ${index !== options.length - 1 ? 'border-b border-gray-100 dark:border-gray-800' : ''}`}
             >
               <div className="flex items-center gap-3 sm:gap-4">
                 {option.icon && (
                   <div className={`w-8 h-8 sm:w-10 sm:h-10 rounded-full flex items-center justify-center text-base sm:text-xl ${
                     selectedValue === option.value 
                       ? 'bg-gradient-to-r from-blue-500 to-purple-500 text-white' 
                       : 'bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400'
                   }`}>
                     {option.icon}
                   </div>
                 )}
                 <div className="text-left flex-1">
                   <div className={`font-semibold text-sm sm:text-base lg:text-lg ${
                     selectedValue === option.value 
                       ? 'text-blue-600 dark:text-blue-400' 
                       : 'text-gray-900 dark:text-white'
                   }`}>
                     {option.label}
                   </div>
                   {option.description && (
                     <div className="text-xs sm:text-sm text-gray-500 dark:text-gray-400 mt-0.5 sm:mt-1">
                       {option.description}
                     </div>
                   )}
                                  </div>
               </div>
               
               {selectedValue === option.value && (
                 <div className="w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 flex items-center justify-center">
                   <Check className="w-3 h-3 sm:w-4 sm:h-4 text-white" />
                 </div>
               )}
             </button>
           ))}
         </div>
        
        {/* 底部安全区域 */}
        <div className="h-8" />
      </div>
    </div>
  );
} 