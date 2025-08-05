"use client";
import React, { useState, useEffect, useRef } from "react";
import { useVip } from "@/hooks/useVip";

const slides = [
  // 图片素材
  { type: "image", src: "/images/header/img/High-Roller.webp" },
  { type: "image", src: "/images/header/img/Sunday.webp" },
  { type: "image", src: "/images/header/img/Saturday.webp" },
  { type: "image", src: "/images/header/img/Friday.webp" },
  { type: "image", src: "/images/header/img/Thursday.webp" },
  { type: "image", src: "/images/header/img/Wednesday.webp" },
  { type: "image", src: "/images/header/img/Monday.webp" },
  // 视频素材
  { type: "video", src: "/images/header/video/1130455056-gates-of-olympus-animated-banner-858x480-2024.mp4" },
];

const AUTO_PLAY_INTERVAL = 4000; // 4秒自动切换

export default function HeaderCarousel() {
  const { isLoggedIn } = useVip();
  const [idx, setIdx] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const [progress, setProgress] = useState(0);
  const autoPlayRef = useRef<NodeJS.Timeout | null>(null);
  const progressRef = useRef<NodeJS.Timeout | null>(null);
  const touchStartRef = useRef<number>(0);
  const touchEndRef = useRef<number>(0);

  // 未登录时只显示第一张，已登录时显示所有轮播
  const currentSlides = isLoggedIn ? slides : [slides[0]];

  // 清理所有定时器
  const clearAllTimers = () => {
    if (autoPlayRef.current) {
      clearTimeout(autoPlayRef.current);
      autoPlayRef.current = null;
    }
    if (progressRef.current) {
      clearInterval(progressRef.current);
      progressRef.current = null;
    }
  };

  // 开始自动轮播
  const startAutoPlay = () => {
    clearAllTimers();
    
    // 未登录时不自动轮播
    if (!isLoggedIn) {
      return;
    }
    
    // 重置进度
    setProgress(0);
    
    // 启动进度条动画
    progressRef.current = setInterval(() => {
      setProgress(prev => prev + 1);
    }, AUTO_PLAY_INTERVAL / 100);
    
    // 4秒后切换到下一张
    autoPlayRef.current = setTimeout(() => {
      setIdx(prevIdx => (prevIdx + 1) % currentSlides.length);
    }, AUTO_PLAY_INTERVAL);
  };

  // 自动轮播控制
  useEffect(() => {
    if (isAutoPlaying && isLoggedIn) {
      startAutoPlay();
    } else {
      clearAllTimers();
    }

    return clearAllTimers;
  }, [idx, isAutoPlaying, isLoggedIn]);

  // 暂停自动播放
  const pauseAutoPlay = () => {
    setIsAutoPlaying(false);
  };

  // 恢复自动播放
  const resumeAutoPlay = () => {
    setIsAutoPlaying(true);
  };

  // 手势滑动处理
  const handleTouchStart = (e: React.TouchEvent) => {
    if (!isLoggedIn) return; // 未登录时禁用滑动
    touchStartRef.current = e.touches[0].clientX;
    pauseAutoPlay();
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (!isLoggedIn) return; // 未登录时禁用滑动
    touchEndRef.current = e.touches[0].clientX;
  };

  const handleTouchEnd = () => {
    if (!isLoggedIn) return; // 未登录时禁用滑动
    
    const swipeThreshold = 50;
    const diff = touchStartRef.current - touchEndRef.current;

    if (Math.abs(diff) > swipeThreshold) {
      if (diff > 0) {
        // 向左滑动，下一张
        setIdx(prevIdx => (prevIdx + 1) % currentSlides.length);
      } else {
        // 向右滑动，上一张
        setIdx(prevIdx => (prevIdx - 1 + currentSlides.length) % currentSlides.length);
      }
    }

    // 延迟恢复自动播放
    setTimeout(resumeAutoPlay, 1000);
  };

  // 点击指示点切换
  const goToSlide = (slideIndex: number) => {
    if (!isLoggedIn) return; // 未登录时禁用点击切换
    setIdx(slideIndex);
    pauseAutoPlay();
    setTimeout(resumeAutoPlay, 1000);
  };

  return (
    <div 
      className="relative w-full h-[200px] md:h-[220px] overflow-hidden mb-4"
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
    >
      {/* 轮播内容 */}
      {currentSlides.map((slide, i) => (
        <div
          key={i}
          className={`absolute inset-0 transition-opacity duration-500 ${i === idx ? "opacity-100 z-10" : "opacity-0 z-0"}`}
        >
          {slide.type === "image" ? (
            <img src={slide.src} alt="banner" className="w-full h-full object-cover" draggable={false} />
          ) : (
            <video
              src={slide.src}
              className="w-full h-full object-cover"
              autoPlay
              loop
              muted
              playsInline
            />
          )}
        </div>
      ))}

      {/* 未登录时的欢迎奖励内容 */}
      {!isLoggedIn && (
        <div className="absolute inset-0 z-20 flex items-center">
          <div className="w-2/3 h-full flex items-center justify-center pb-16 pt-12">
            <div className="text-center text-white px-4 sm:px-6">
              <h2 className="text-2xl sm:text-3xl font-bold mb-1.5 text-white whitespace-nowrap">WELCOME BONUS</h2>
              <p className="text-xs sm:text-sm mb-1.5 text-white/90">UP TO</p>
              <div className="text-4xl sm:text-5xl font-bold text-yellow-400 mb-5 drop-shadow-lg" style={{ textShadow: '0 2px 4px rgba(0,0,0,0.3)' }}>
                ₱6,888
              </div>
              <button className="bg-gradient-to-r from-red-500 to-orange-500 text-white px-6 sm:px-8 py-2.5 sm:py-3 rounded-full font-bold text-xs sm:text-sm hover:from-red-600 hover:to-orange-600 transition-all duration-200 shadow-lg hover:shadow-xl transform hover:scale-105">
                Join Now
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 进度条指示点 - 只在已登录时显示 */}
      {isLoggedIn && currentSlides.length > 1 && (
        <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1.5 z-20">
          {currentSlides.map((_, i) => (
            <button
              key={i}
              className={`relative overflow-hidden ${
                i === idx 
                  ? "w-8 h-2 rounded-full bg-white/30" 
                  : "w-2 h-2 rounded-full bg-white/40"
              }`}
              onClick={() => goToSlide(i)}
              aria-label={`Go to slide ${i + 1}`}
            >
              {i === idx && (
                <div 
                  className="absolute left-0 top-0 h-full bg-white rounded-full transition-all duration-300 ease-linear"
                  style={{ width: `${progress}%` }}
                />
              )}
            </button>
          ))}
        </div>
      )}
    </div>
  );
} 