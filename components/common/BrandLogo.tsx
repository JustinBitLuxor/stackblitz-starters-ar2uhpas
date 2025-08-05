'use client'

import React from 'react'
import Image from 'next/image'

interface BrandLogoProps {
  size?: 'sm' | 'md' | 'lg'
  className?: string
}

const BrandLogo: React.FC<BrandLogoProps> = ({ size = 'md', className = '' }) => {
  // 尺寸映射
  const sizeMap = {
    sm: { width: 32, height: 32, className: 'w-8 h-8' },
    md: { width: 40, height: 40, className: 'w-10 h-10' },
    lg: { width: 64, height: 64, className: 'w-16 h-16' }
  }
  
  const { width, height, className: sizeClass } = sizeMap[size]
  
  return (
    <div className={`${sizeClass} ${className}`}>
      <Image 
        src="/images/king_logo/king-0.png"
        alt="KING.PH Logo"
        width={width}
        height={height}
        className="w-full h-full object-contain"
        priority
      />
    </div>
  )
}

export default BrandLogo 