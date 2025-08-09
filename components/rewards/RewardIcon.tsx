'use client';
import React, { useState } from 'react';
import Image from 'next/image';

interface RewardIconProps {
  name: string;
  size?: number;
  className?: string;
}

// 备用图标映射
const fallbackIcons: Record<string, string> = {
  login: '✅',
  slots: '🎰',
  sports: '⚽',
  gift: '🎁',
  chest: '📦',
  cashback: '💰',
  'free-spins': '🎡',
  bingo: '🎱',
  default: '🎯'
};

export default function RewardIcon({ name, size = 22, className = '' }: RewardIconProps) {
  const [imageError, setImageError] = useState(false);
  const path = `/icons/rewards/${name}.svg`;
  
  const handleImageError = () => {
    setImageError(true);
  };

  if (imageError) {
    return (
      <div 
        className={`flex items-center justify-center ${className}`}
        style={{ width: size, height: size, fontSize: size * 0.7 }}
      >
        {fallbackIcons[name] || fallbackIcons.default}
      </div>
    );
  }

  return (
    <Image 
      src={path} 
      alt={name} 
      width={size} 
      height={size} 
      className={`${className} transition-transform duration-200 hover:scale-110`}
      onError={handleImageError}
    />
  );
}

