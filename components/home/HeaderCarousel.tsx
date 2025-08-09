"use client";
import React, { useState, useEffect, useRef } from "react";
import { useAuth } from "@/hooks/useAuth";

const slides = [
  // 图片素材 - 未登录用户显示的新banner
  { type: "image", src: "/images/header/556f263a-ef1a-49ea-ab13-fb462e1a2ac7.webp" },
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

// 欢迎礼包阶段配置 - 重新排序为对角线动画
const welcomeStages = [
  { icon: "📱", action: "Bind Phone", reward: "+₱200", delay: 0, position: "top-left" },
  { icon: "📲", action: "Download APP", reward: "+₱500", delay: 300, position: "top-right" },
  { icon: "💳", action: "First Deposit", reward: "100% Bonus", delay: 600, position: "bottom-left" },
  { icon: "📘", action: "Follow Facebook", reward: "+₱300", delay: 900, position: "bottom-right" },
];

export default function HeaderCarousel() {
  const { isLoggedIn } = useAuth();
  const [idx, setIdx] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const [progress, setProgress] = useState(0);
  const [showWelcomeAnimation, setShowWelcomeAnimation] = useState(false);
  const [visibleStages, setVisibleStages] = useState<number[]>([]);
  const [showPandaAnimation, setShowPandaAnimation] = useState(false);
  const [pandaPosition, setPandaPosition] = useState(0);
  const [explodedStages, setExplodedStages] = useState<number[]>([]);
  const [showFinalAnimation, setShowFinalAnimation] = useState(false);
  const [showBat, setShowBat] = useState(false);
  const [contentDisappearing, setContentDisappearing] = useState(false);
  const [isScrolling, setIsScrolling] = useState(false);
  const autoPlayRef = useRef<NodeJS.Timeout | null>(null);
  const progressRef = useRef<NodeJS.Timeout | null>(null);
  const touchStartRef = useRef<number>(0);
  const touchEndRef = useRef<number>(0);
  const scrollTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  // 未登录时只显示第一张，已登录时显示所有轮播
  const currentSlides = isLoggedIn ? slides : [slides[0]];

  // 滚动性能优化
  useEffect(() => {
    let ticking = false;

    const handleScroll = () => {
      if (!ticking) {
        requestAnimationFrame(() => {
          setIsScrolling(true);
          
          // 清除之前的定时器
          if (scrollTimeoutRef.current) {
            clearTimeout(scrollTimeoutRef.current);
          }
          
          // 滚动停止后恢复动画
          scrollTimeoutRef.current = setTimeout(() => {
            setIsScrolling(false);
          }, 150);
          
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (scrollTimeoutRef.current) {
        clearTimeout(scrollTimeoutRef.current);
      }
    };
  }, []);

  // 启动欢迎礼包动画
  useEffect(() => {
    if (!isLoggedIn) {
      startNewCycle();
    }
  }, [isLoggedIn]);

  // 熊猫动画序列
  const startPandaAnimation = () => {
    // 依次移动到每个阶段并敲打
    welcomeStages.forEach((stage, index) => {
      setTimeout(() => {
        setPandaPosition(index);
        // 敲打效果
        setTimeout(() => {
          setExplodedStages(prev => [...prev, index]);
        }, 300); // 熊猫到达后300ms触发爆炸
      }, index * 800); // 每800ms移动到下一个位置
    });

    // 完成所有阶段后，启动最终动画
    setTimeout(() => {
      setShowFinalAnimation(true);
      startFinalAnimation();
    }, welcomeStages.length * 800 + 1000); // 所有阶段完成后1秒
  };

  // 最终动画序列
  const startFinalAnimation = () => {
    // 熊猫移动到总奖励右侧
    setTimeout(() => {
      setPandaPosition(4); // 特殊位置：总奖励右侧
      
      // 显示棒球棒
      setTimeout(() => {
        setShowBat(true);
        
        // 熊猫被击打，撞击总奖励
        setTimeout(() => {
          setContentDisappearing(true);
          
          // 内容消失后，重置所有状态并重新开始动画
          setTimeout(() => {
            resetAnimation();
            startNewCycle();
          }, 1000); // 等待消失动画完成
        }, 500);
      }, 300);
    }, 500);
  };

  // 重置所有动画状态
  const resetAnimation = () => {
    setShowWelcomeAnimation(false);
    setVisibleStages([]);
    setShowPandaAnimation(false);
    setPandaPosition(0);
    setExplodedStages([]);
    setShowFinalAnimation(false);
    setShowBat(false);
    setContentDisappearing(false);
  };

  // 开始新的动画循环
  const startNewCycle = () => {
    // 延迟启动动画
    const timer = setTimeout(() => {
      setShowWelcomeAnimation(true);
      
      // 依次显示各个阶段
      welcomeStages.forEach((stage, index) => {
        setTimeout(() => {
          setVisibleStages(prev => [...prev, index]);
        }, stage.delay);
      });

      // 所有阶段显示完成后，启动熊猫动画
      setTimeout(() => {
        setShowPandaAnimation(true);
        startPandaAnimation();
      }, 2000); // 2秒后开始熊猫动画

    }, 500);

    return () => clearTimeout(timer);
  };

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
    
    // 重置进度
    setProgress(0);
    
    // 启动进度条动画
    progressRef.current = setInterval(() => {
      setProgress(prev => prev + 1);
    }, AUTO_PLAY_INTERVAL / 100);
    
    // 4秒后切换到下一张
    autoPlayRef.current = setTimeout(() => {
      // 只有已登录用户才需要轮播
      if (isLoggedIn) {
        setIdx(prevIdx => (prevIdx + 1) % currentSlides.length);
      }
    }, AUTO_PLAY_INTERVAL);
  };

  // 自动轮播控制
  useEffect(() => {
    if (isAutoPlaying) {
      startAutoPlay();
    } else {
      clearAllTimers();
    }

    return clearAllTimers;
  }, [idx, isAutoPlaying]);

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
    // 只有已登录用户才能滑动
    if (!isLoggedIn) return;
    touchStartRef.current = e.touches[0].clientX;
    pauseAutoPlay();
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    // 只有已登录用户才能滑动
    if (!isLoggedIn) return;
    touchEndRef.current = e.touches[0].clientX;
  };

  const handleTouchEnd = () => {
    // 只有已登录用户才能滑动
    if (!isLoggedIn) return;
    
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
    // 只有已登录用户才能点击切换
    if (!isLoggedIn) return;
    setIdx(slideIndex);
    pauseAutoPlay();
    setTimeout(resumeAutoPlay, 1000);
  };

  return (
    <div 
      className="relative w-full h-[260px] md:h-[300px] overflow-hidden mb-4 mt-16 will-change-transform"
      style={{ transform: 'translateZ(0)' }}
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
    >
      {/* 未登录用户 - 动态欢迎礼包Banner */}
      {!isLoggedIn && (
        <>
          {/* 背景图片 */}
          <div className="absolute inset-0">
            <img 
              src="/images/header/img/Saturday.webp" 
              alt="KING.PH Gaming Banner" 
              className="w-full h-full object-cover" 
              draggable={false} 
            />
            
            {/* 左侧渐变遮罩 */}
            <div className="absolute inset-0 bg-gradient-to-r from-black/40 via-transparent to-transparent"></div>
          </div>

          {/* 主要内容覆盖层 - 响应式布局 */}
          <div className="absolute inset-0 z-20 flex flex-col justify-center px-3 md:px-4">
            <div className="max-w-[75%] md:max-w-[70%]"> {/* 移动端更宽，桌面端稍窄 */}
              {/* 主标题 - 欢迎礼包 */}
              <div className={`mb-2 md:mb-3 transition-all duration-1000 ${showWelcomeAnimation ? 'opacity-100 transform translate-y-0' : 'opacity-0 transform translate-y-4'} ${
                contentDisappearing ? 'opacity-0 transform -translate-x-full' : ''
              }`}>
                <div className="bg-gradient-to-r from-orange-500 to-red-500 px-2.5 md:px-3 py-1 md:py-1.5 rounded-full shadow-[0_18px_42px_-16px_rgba(0,0,0,.65)] inline-block">
                  <h1 className="text-white font-bold text-xs tracking-wide">WELCOME BONUS</h1>
                </div>
              </div>
              
              {/* 总奖励金额 */}
              <div className={`mb-2 md:mb-3 transition-all duration-1000 delay-200 ${showWelcomeAnimation ? 'opacity-100 transform translate-y-0' : 'opacity-0 transform translate-y-4'} ${
                contentDisappearing ? 'opacity-0 transform -translate-x-full' : ''
              } relative`}>
                <div className="bg-black/60 backdrop-blur-sm px-2.5 md:px-3 py-1 md:py-1.5 rounded-lg inline-block">
                  <div className="text-white text-xs font-medium mb-0.5 md:mb-1">GET UP TO</div>
                  <div className="text-yellow-400 font-bold text-sm md:text-base">₱7,888 FREE</div>
                </div>
                
                {/* 棒球棒 */}
                {showBat && (
                  <div className="absolute -right-8 top-1/2 transform -translate-y-1/2 animate-pulse">
                    <div className="w-6 h-2.5 bg-brown-600 rounded-full transform rotate-45"></div>
                    <div className="w-2 h-4 bg-brown-800 rounded-full ml-1"></div>
                  </div>
                )}
              </div>
              
              {/* 动态泡泡阶段展示 - 2x2网格布局 */}
              <div className={`grid grid-cols-2 gap-2 md:gap-3 mb-2 md:mb-3 relative transition-all duration-1000 ${
                contentDisappearing ? 'opacity-0 transform -translate-x-full' : ''
              }`}>
                {welcomeStages.map((stage, index) => (
                  <div
                    key={index}
                    className={`transition-all duration-700 ease-out transform ${
                      visibleStages.includes(index)
                        ? 'opacity-100 scale-100 rotate-0'
                        : 'opacity-0 scale-75 rotate-12'
                    }`}
                    style={{ 
                      transitionDelay: `${stage.delay}ms`,
                      transformOrigin: stage.position === 'top-left' ? 'top left' :
                                    stage.position === 'top-right' ? 'top right' :
                                    stage.position === 'bottom-left' ? 'bottom left' : 'bottom right'
                    }}
                  >
                    <div className={`bg-white/20 backdrop-blur-sm px-2 md:px-2.5 py-1.5 md:py-2 rounded-full border border-white/30 w-full hover:scale-105 hover:bg-white/30 transition-all duration-300 group cursor-pointer relative ${
                      explodedStages.includes(index) && !isScrolling ? 'animate-pulse' : ''
                    }`}>
                      <div className="flex items-center justify-center gap-1 md:gap-1.5">
                        <span className="text-white text-xs group-hover:animate-bounce transition-all duration-300">{stage.icon}</span>
                        <div className="flex flex-col items-start">
                          <span className="text-white text-xs font-medium leading-tight">{stage.action}</span>
                          <span className={`text-yellow-400 text-xs font-bold leading-tight transition-all duration-500 ${
                            explodedStages.includes(index) && !isScrolling ? 'scale-125 text-yellow-300 animate-bounce' : ''
                          }`}>
                            {stage.reward}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}

                {/* 熊猫角色 */}
                {showPandaAnimation && (
                  <div 
                    className={`absolute w-8 h-8 transition-all duration-800 ease-in-out z-10 will-change-transform ${
                      showFinalAnimation ? 'animate-bounce' : ''
                    }`}
                    style={{
                      left: pandaPosition === 0 ? '10%' : 
                            pandaPosition === 1 ? '60%' : 
                            pandaPosition === 2 ? '10%' : 
                            pandaPosition === 3 ? '60%' :
                            pandaPosition === 4 ? '85%' : '10%',
                      top: pandaPosition === 0 || pandaPosition === 1 ? '10%' : 
                           pandaPosition === 2 || pandaPosition === 3 ? '60%' :
                           pandaPosition === 4 ? '50%' : '10%',
                      transform: 'translate(-50%, -50%) translateZ(0)'
                    }}
                  >
                    <img 
                      src="/images/vip/persona/1365a285b7e01b9a350cdff9edc3695a.avif"
                      alt="Panda"
                      className={`w-full h-full object-cover rounded-full border-2 border-white shadow-[0_18px_42px_-16px_rgba(0,0,0,.65)] ${
                        showFinalAnimation && !isScrolling ? 'animate-spin' : !isScrolling ? 'animate-bounce' : ''
                      }`}
                    />
                    {/* 敲打效果 */}
                    {!showFinalAnimation && !isScrolling && (
                      <div className="absolute -right-2 -top-2 w-4 h-4 bg-yellow-400 rounded-full animate-ping"></div>
                    )}
                  </div>
                )}
              </div>

              {/* CTA按钮 - 紧凑布局 */}
              <div className={`flex flex-col gap-1 md:gap-1.5 transition-all duration-1000 delay-1200 ${showWelcomeAnimation ? 'opacity-100 transform translate-y-0' : 'opacity-0 transform translate-y-4'} ${
                contentDisappearing ? 'opacity-0 transform -translate-x-full' : ''
              }`}>
                <button className="bg-gradient-to-r from-orange-500 to-red-500 text-white font-bold py-1 md:py-1.5 px-2.5 md:px-3 rounded-full shadow-[0_18px_42px_-16px_rgba(0,0,0,.65)] hover:shadow-[0_18px_42px_-16px_rgba(0,0,0,.65)]-xl transform hover:scale-105 transition-all duration-300 border border-white/20 text-xs w-fit animate-pulse">
                  JOIN NOW
                </button>
                <button className="bg-white/20 backdrop-blur-sm text-white font-medium py-0.5 md:py-1 px-2 md:px-2.5 rounded-full border border-white/30 hover:bg-white/30 transition-all duration-300 text-xs w-fit">
                  LEARN MORE
                </button>
              </div>
            </div>
          </div>
        </>
      )}

      {/* 已登录用户的原有内容 */}
      {isLoggedIn && (
        <>
          {/* 主背景渐变 - 更简洁的配色 */}
          <div className="absolute inset-0 bg-gradient-to-br from-orange-400 via-red-500 to-pink-500"></div>

          {/* 主要内容区域 */}
          <div className="relative z-10 h-full flex flex-col items-center justify-center px-4">
            {/* 主标题 */}
            <div className="mb-3">
              <div className="bg-orange-500 px-6 py-2 rounded-full shadow-[0_18px_42px_-16px_rgba(0,0,0,.65)]">
                <h1 className="text-white font-bold text-base tracking-wide text-center">LEVEL-UP REWARDS</h1>
              </div>
            </div>
            
            {/* 奖品信息框 */}
            <div className="mb-3">
              <div className="bg-black/80 backdrop-blur-sm px-4 py-2 rounded-lg text-center">
                <div className="flex items-center justify-center gap-1 mb-1">
                  <span className="text-yellow-400 text-xs">⚡</span>
                  <span className="text-white text-xs font-medium">IN TOTAL PRIZES</span>
                  <span className="text-yellow-400 text-xs">⚡</span>
                </div>
                <div className="text-yellow-400 font-bold text-xl md:text-2xl">100,000,000P+</div>
              </div>
            </div>
            
            {/* 中央人物和主要奖品 */}
            <div className="flex items-center justify-center gap-4 mb-3">
              {/* 中央人物 */}
              <div className="relative">
                <div className="w-14 h-14 rounded-full overflow-hidden border-2 border-white shadow-[0_18px_42px_-16px_rgba(0,0,0,.65)]">
                  <img 
                    src="/images/vip/persona/215c193590b4272538e4e553b1144e58.avif" 
                    alt="VIP Persona" 
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
              
              {/* 主要奖品展示 */}
              <div className="flex gap-2">
                {/* LV 100 - 汽车 */}
                <div className="text-center">
                  <div className="bg-white w-10 h-8 rounded flex items-center justify-center mb-1 shadow-[0_18px_42px_-16px_rgba(0,0,0,.65)]-sm">
                    <span className="text-sm">🚗</span>
                  </div>
                  <div className="text-white text-xs font-medium">LV 100</div>
                </div>
                
                {/* LV 90 - 笔记本电脑 */}
                <div className="text-center">
                  <div className="bg-white w-10 h-8 rounded flex items-center justify-center mb-1 shadow-[0_18px_42px_-16px_rgba(0,0,0,.65)]-sm">
                    <span className="text-sm">💻</span>
                  </div>
                  <div className="text-white text-xs font-medium">LV 90</div>
                </div>
                
                {/* LV 80 - 手机 */}
                <div className="text-center">
                  <div className="bg-white w-10 h-8 rounded flex items-center justify-center mb-1 shadow-[0_18px_42px_-16px_rgba(0,0,0,.65)]-sm">
                    <span className="text-sm">📱</span>
                  </div>
                  <div className="text-white text-xs font-medium">LV 80</div>
                </div>
              </div>
            </div>

            {/* 底部信息栏 */}
            <div className="flex items-center gap-3">
              {/* 日期信息 */}
              <div className="bg-white/20 px-3 py-1 rounded-full">
                <span className="text-white text-xs font-medium">08/01 - 08/31</span>
              </div>
              
              {/* CTA按钮 */}
              <button className="bg-orange-500 text-white font-bold py-1.5 px-4 rounded-full shadow-[0_18px_42px_-16px_rgba(0,0,0,.65)] hover:shadow-[0_18px_42px_-16px_rgba(0,0,0,.65)] transform hover:scale-105 transition-all duration-300 text-xs">
                JOIN NOW
              </button>
            </div>
          </div>

          {/* 轮播内容 - 只在已登录时显示 */}
          {currentSlides.length > 1 && (
            <>
              {currentSlides.map((slide, i) => (
                <div
                  key={i}
                  className={`absolute inset-0 transition-all duration-700 ${i === idx ? "opacity-100 z-10 scale-100" : "opacity-0 z-0 scale-105"}`}
                >
                  {slide.type === "image" ? (
                    <img 
                      src={slide.src} 
                      alt="banner" 
                      className="w-full h-full object-cover transform transition-transform duration-700 hover:scale-105" 
                      draggable={false} 
                    />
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

              {/* 进度条指示点 */}
              <div className="absolute bottom-2 left-1/2 -translate-x-1/2 flex gap-1 z-20">
                {currentSlides.map((_, i) => (
                  <button
                    key={i}
                    className={`relative overflow-hidden transition-all duration-300 hover:scale-125 ${
                      i === idx 
                        ? "w-6 h-2.5 rounded-full bg-white/60 shadow-[0_18px_42px_-16px_rgba(0,0,0,.65)]" 
                        : "w-1.5 h-2.5 rounded-full bg-white/40 hover:bg-white/60"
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
            </>
          )}
        </>
      )}
    </div>
  );
} 