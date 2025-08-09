'use client';

import React, { useState, useRef, useEffect } from 'react';
import { 
  X, 
  RefreshCw, 
  Maximize2, 
  Minimize2, 
  DollarSign, 
  Gift, 
  ArrowLeft,
  Heart,
  Clock,
  Star,
  GripVertical
} from 'lucide-react';
import GameQuickSwitch from './GameQuickSwitch';

interface FloatingGameWindowProps {
  onClose: () => void;
  onRefresh: () => void;
  onFullscreen: () => void;
  onBack: () => void;
  onDeposit: () => void;
  onRewards: () => void;
  isFullscreen: boolean;
  isLoading: boolean;
}

interface Position {
  x: number;
  y: number;
}

export default function FloatingGameWindow({
  onClose,
  onRefresh,
  onFullscreen,
  onBack,
  onDeposit,
  onRewards,
  isFullscreen,
  isLoading
}: FloatingGameWindowProps) {
  const [position, setPosition] = useState<Position>({ x: 20, y: 20 });
  const [isDragging, setIsDragging] = useState(false);
  const [dragOffset, setDragOffset] = useState<Position>({ x: 0, y: 0 });
  const [showQuickSwitch, setShowQuickSwitch] = useState(false);
  
  const windowRef = useRef<HTMLDivElement>(null);
  const dragHandleRef = useRef<HTMLDivElement>(null);
  
  // 获取屏幕边界
  const getScreenBounds = () => {
    const windowWidth = window.innerWidth;
    const windowHeight = window.innerHeight;
    const windowElement = windowRef.current;
    
    if (!windowElement) return { minX: 0, maxX: 0, minY: 0, maxY: 0 };
    
    const windowRect = windowElement.getBoundingClientRect();
    const windowWidth_px = windowRect.width;
    const windowHeight_px = windowRect.height;
    
    return {
      minX: 0,
      maxX: windowWidth - windowWidth_px,
      minY: 0,
      maxY: windowHeight - windowHeight_px
    };
  };
  
  // 边界吸附效果
  const snapToBoundary = (pos: Position): Position => {
    const bounds = getScreenBounds();
    const snapThreshold = 50; // 吸附阈值
    
    let newX = pos.x;
    let newY = pos.y;
    
    // 水平吸附
    if (pos.x <= snapThreshold) {
      newX = 0;
    } else if (pos.x >= bounds.maxX - snapThreshold) {
      newX = bounds.maxX;
    }
    
    // 垂直吸附
    if (pos.y <= snapThreshold) {
      newY = 0;
    } else if (pos.y >= bounds.maxY - snapThreshold) {
      newY = bounds.maxY;
    }
    
    return { x: newX, y: newY };
  };
  
  // 开始拖拽
  const handleMouseDown = (e: React.MouseEvent) => {
    if (e.target !== dragHandleRef.current && !dragHandleRef.current?.contains(e.target as Node)) {
      return;
    }
    
    setIsDragging(true);
    const rect = windowRef.current?.getBoundingClientRect();
    if (rect) {
      setDragOffset({
        x: e.clientX - rect.left,
        y: e.clientY - rect.top
      });
    }
  };
  
  // 拖拽中
  const handleMouseMove = (e: MouseEvent) => {
    if (!isDragging) return;
    
    const newX = e.clientX - dragOffset.x;
    const newY = e.clientY - dragOffset.y;
    
    // 应用边界吸附
    const snappedPosition = snapToBoundary({ x: newX, y: newY });
    setPosition(snappedPosition);
  };
  
  // 结束拖拽
  const handleMouseUp = () => {
    setIsDragging(false);
  };
  
  // 触摸事件处理（移动端）
  const handleTouchStart = (e: React.TouchEvent) => {
    if (e.target !== dragHandleRef.current && !dragHandleRef.current?.contains(e.target as Node)) {
      return;
    }
    
    setIsDragging(true);
    const touch = e.touches[0];
    const rect = windowRef.current?.getBoundingClientRect();
    if (rect) {
      setDragOffset({
        x: touch.clientX - rect.left,
        y: touch.clientY - rect.top
      });
    }
  };
  
  const handleTouchMove = (e: TouchEvent) => {
    if (!isDragging) return;
    
    const touch = e.touches[0];
    const newX = touch.clientX - dragOffset.x;
    const newY = touch.clientY - dragOffset.y;
    
    const snappedPosition = snapToBoundary({ x: newX, y: newY });
    setPosition(snappedPosition);
  };
  
  const handleTouchEnd = () => {
    setIsDragging(false);
  };
  
  // 事件监听器
  useEffect(() => {
    if (isDragging) {
      document.addEventListener('mousemove', handleMouseMove);
      document.addEventListener('mouseup', handleMouseUp);
      document.addEventListener('touchmove', handleTouchMove);
      document.addEventListener('touchend', handleTouchEnd);
      
      return () => {
        document.removeEventListener('mousemove', handleMouseMove);
        document.removeEventListener('mouseup', handleMouseUp);
        document.removeEventListener('touchmove', handleTouchMove);
        document.removeEventListener('touchend', handleTouchEnd);
      };
    }
  }, [isDragging, dragOffset]);
  
  return (
    <>
      {/* 可拖拽悬浮窗 */}
      <div
        ref={windowRef}
        className={`fixed z-50 bg-white/90 backdrop-blur-md rounded-2xl shadow-[0_18px_42px_-16px_rgba(0,0,0,.65)]-2xl border border-white/20 transition-shadow-[0_18px_42px_-16px_rgba(0,0,0,.65)] duration-300 ${
          isDragging ? 'shadow-[0_18px_42px_-16px_rgba(0,0,0,.65)]-3xl scale-105' : 'hover:shadow-[0_18px_42px_-16px_rgba(0,0,0,.65)]-3xl'
        }`}
        style={{
          left: `${position.x}px`,
          top: `${position.y}px`,
          cursor: isDragging ? 'grabbing' : 'default'
        }}
        onMouseDown={handleMouseDown}
        onTouchStart={handleTouchStart}
      >
        {/* 拖拽手柄 */}
        <div
          ref={dragHandleRef}
          className="flex items-center justify-between p-3 border-b border-gray-200/50 cursor-grab active:cursor-grabbing"
        >
          <div className="flex items-center gap-2">
            <GripVertical className="w-4 h-4 text-gray-500" />
            <span className="text-sm font-semibold text-gray-700">Game Panel</span>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-full hover:bg-gray-200/50 transition-colors"
          >
            <X className="w-4 h-4 text-gray-500" />
          </button>
        </div>
        
        {/* 主要内容 */}
        <div className="p-4 space-y-3">
          {/* 快捷操作按钮 */}
          <div className="grid grid-cols-2 gap-2">
            <button
              onClick={onDeposit}
              className="flex items-center gap-2 p-2 bg-gradient-to-r from-green-500 to-emerald-500 text-white rounded-lg hover:from-green-600 hover:to-emerald-600 transition-all duration-200"
            >
              <DollarSign className="w-4 h-4" />
              <span className="text-xs font-medium">Deposit</span>
            </button>
            
            <button
              onClick={onRewards}
              className="flex items-center gap-2 p-2 bg-gradient-to-r from-yellow-500 to-orange-500 text-white rounded-lg hover:from-yellow-600 hover:to-orange-600 transition-all duration-200"
            >
              <Gift className="w-4 h-4" />
              <span className="text-xs font-medium">Rewards</span>
            </button>
          </div>
          
          {/* 游戏控制按钮 */}
          <div className="grid grid-cols-3 gap-2">
            <button
              onClick={onRefresh}
              disabled={isLoading}
              className="flex items-center justify-center p-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200"
            >
              <RefreshCw className={`w-4 h-4 ${isLoading ? 'animate-spin' : ''}`} />
            </button>
            
            <button
              onClick={onFullscreen}
              className="flex items-center justify-center p-2 bg-purple-500 text-white rounded-lg hover:bg-purple-600 transition-all duration-200"
            >
              {isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
            </button>
            
            <button
              onClick={onBack}
              className="flex items-center justify-center p-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-all duration-200"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
          </div>
          
          {/* 游戏切换按钮 */}
          <div className="grid grid-cols-2 gap-2">
            <button
              onClick={() => setShowQuickSwitch(true)}
              className="flex items-center gap-2 p-2 bg-gradient-to-r from-pink-500 to-rose-500 text-white rounded-lg hover:from-pink-600 hover:to-rose-600 transition-all duration-200"
            >
              <Star className="w-4 h-4" />
              <span className="text-xs font-medium">Popular</span>
            </button>
            
            <button
              onClick={() => setShowQuickSwitch(true)}
              className="flex items-center gap-2 p-2 bg-gradient-to-r from-indigo-500 to-blue-500 text-white rounded-lg hover:from-indigo-600 hover:to-blue-600 transition-all duration-200"
            >
              <Clock className="w-4 h-4" />
              <span className="text-xs font-medium">Recent</span>
            </button>
          </div>
        </div>
      </div>
      
      {/* 游戏快速切换弹窗 */}
      {showQuickSwitch && (
        <GameQuickSwitch
          onClose={() => setShowQuickSwitch(false)}
        />
      )}
    </>
  );
} 