'use client';
import React from 'react';

// Game Provider - 简化版本
// 使用 Zustand Store 进行状态管理，Provider 只是一个包装器

interface GameProviderProps {
  children: React.ReactNode;
}

export function GameProvider({ children }: GameProviderProps) {
  // 由于使用 Zustand Store，这里不需要复杂的状态管理
  // Provider 主要用于未来的扩展和一致性
  
  return (
    <>
      {children}
    </>
  );
}

// 导出默认的 Provider
export default GameProvider;
