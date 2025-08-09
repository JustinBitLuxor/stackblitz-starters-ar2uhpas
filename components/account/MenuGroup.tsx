// components/account/MenuGroup.tsx

import { ChevronRight } from "lucide-react";
import React from "react";

export interface MenuItem {
  icon: React.ElementType;
  label: string;
  action: () => void;
  color?: string;
  danger?: boolean;
  showArrow?: boolean;
  rightContent?: React.ReactNode;
}

export function MenuGroup({ items }: { items: MenuItem[] }) {
  return (
    <div className="bg-[#F4F4F4] dark:bg-gray-800 rounded-xl shadow-[0_18px_42px_-16px_rgba(0,0,0,.65)]-sm overflow-hidden">
      {items.map((item, index) => {
        const Icon = item.icon;
        return (
          <div
            key={index}
            className={index !== 0 ? 'border-t border-white/50 dark:border-gray-700' : ''}
          >
            <button
              onClick={item.action}
              className="flex items-center gap-3 px-4 py-4 w-full transition-colors hover:bg-[#E8E8E8] dark:hover:bg-gray-700"
            >
              <Icon className={`w-5 h-5 ${item.color ?? 'text-gray-600'}`} />
              <span className={`flex-1 text-sm font-medium text-left ${item.danger ? 'text-red-600' : 'text-gray-900 dark:text-gray-100'}`}>
                {item.label}
              </span>
              {item.rightContent && (
                <div className="text-sm text-gray-500 dark:text-gray-400">{item.rightContent}</div>
              )}
              {item.showArrow !== false && (
                <ChevronRight className="w-4 h-4 text-gray-400" />
              )}
            </button>
          </div>
        );
      })}
    </div>
  );
}

