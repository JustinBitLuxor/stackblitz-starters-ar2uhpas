'use client'

import React from 'react'

interface BrandLogoProps {
  size?: 'sm' | 'md' | 'lg'
  className?: string
}

const BrandLogo: React.FC<BrandLogoProps> = ({ size = 'md', className = '' }) => {
  // 尺寸映射
  const sizeMap = {
    sm: { fontSize: 'text-sm', className: 'text-sm' },
    md: { fontSize: 'text-base', className: 'text-base' },
    lg: { fontSize: 'text-xl', className: 'text-xl' }
  }
  
  const { fontSize, className: sizeClass } = sizeMap[size]
  
  return (
    <div className={`font-bold text-gray-800 ${sizeClass} ${className}`}>
      <span className="text-orange-500">KING</span>
      <span className="text-gray-600">.PH</span>
    </div>
  )
}

export default BrandLogo 