'use client';

import React, { useState, useEffect, useRef } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { useLocale } from 'next-intl';
import { 
  RefreshCw, 
  X, 
  Maximize2, 
  Minimize2, 
  DollarSign, 
  Gift, 
  ArrowLeft,
  Heart,
  Clock,
  Star,
  Loader2,
  GripVertical,
  Volume2,
  VolumeX,
  Flame,
  Bookmark,
  ArrowRight,
  Check,
  Plus
} from 'lucide-react';
import { useAuth } from '@/hooks/useAuth';
import { getRandomGameLink, getGameLinkByType } from '@/utils/gameLinks';
import GameQuickSwitch from '@/components/game/GameQuickSwitch';
import ConfirmDialog from '@/components/common/ConfirmDialog';

// 根据gameId获取游戏URL的函数
const getGameUrlById = (gameId: string): string => {
  // 这里可以根据gameId映射到具体的游戏URL
  // 目前使用简单的映射逻辑，可以根据实际需求扩展
  
  // 如果gameId包含特定关键词，返回对应类型的游戏
  if (gameId.includes('dbm') || gameId.includes('DBM')) {
    return getGameLinkByType('DBM');
  } else if (gameId.includes('live') || gameId.includes('LIVE')) {
    return getGameLinkByType('LIVE');
  } else if (gameId.includes('rol') || gameId.includes('ROL')) {
    return getGameLinkByType('ROL');
  } else if (gameId.includes('cg') || gameId.includes('CG')) {
    return getGameLinkByType('CG');
  } else if (gameId.includes('wef') || gameId.includes('WEF')) {
    return getGameLinkByType('WEF_SLOT');
  } else if (gameId.includes('wee') || gameId.includes('WEE')) {
    return getGameLinkByType('WEE_SLOT');
  }
  
  // 默认返回随机游戏链接
  return getRandomGameLink();
};

export default function GamePage() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const locale = useLocale();
  const { isLoggedIn } = useAuth();
  

  
  // 游戏相关状态
  const [gameUrl, setGameUrl] = useState('');
  const [isLoading, setIsLoading] = useState(true);
  const [refreshKey, setRefreshKey] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  
     // 功能组显示状态
   const [showFloatingPanel, setShowFloatingPanel] = useState(false);
   const [showQuickSwitch, setShowQuickSwitch] = useState(false);
   const [showExitConfirm, setShowExitConfirm] = useState(false);
   const [quickSwitchInitialTab, setQuickSwitchInitialTab] = useState<'popular' | 'recent' | 'favorites'>('popular');
  
  // 面板位置状态
  const [position, setPosition] = useState({ x: 20, y: 150 });
  
  // 悬浮按钮拖拽状态
  const [buttonPosition, setButtonPosition] = useState({ x: 0, y: 100 });
  const [isDraggingButton, setIsDraggingButton] = useState(false);
  const [hasDragged, setHasDragged] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });
  const [dragStartTime, setDragStartTime] = useState(0);

  // 收藏功能状态
  const [favoriteGames, setFavoriteGames] = useState<any[]>([]);
  const [isCurrentGameFavorited, setIsCurrentGameFavorited] = useState(false);
  const [debugUpdateTrigger, setDebugUpdateTrigger] = useState(0);

  // Refs
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const buttonRef = useRef<HTMLDivElement>(null);
  const floatingRef = useRef<HTMLDivElement>(null);



  // 检查登录状态
  useEffect(() => {
    if (!isLoggedIn) {
      // 保存当前URL以便登录后返回
      sessionStorage.setItem('redirectAfterLogin', window.location.href);
      router.push(`/${locale}/auth?mode=otp`);
      return;
    }
  }, [isLoggedIn, router]);

  // 设置游戏URL
  useEffect(() => {
    // console.log('🎮 Game page: Setting up game URL', {
    //   isLoggedIn,
    //   gameUrl,
    //   searchParams: Object.fromEntries(searchParams.entries()),
    //   timestamp: new Date().toISOString()
    // });
    
    if (!isLoggedIn) return;
    
    const urlFromParams = searchParams.get('gameUrl');
    const gameIdFromParams = searchParams.get('gameId');
    
    if (urlFromParams) {
      const decodedUrl = decodeURIComponent(urlFromParams);
      // console.log('🎮 Game page: Using URL from params', {
      //   originalUrl: urlFromParams,
      //   decodedUrl,
      //   timestamp: new Date().toISOString()
      // });
      setGameUrl(decodedUrl);
    } else if (gameIdFromParams) {
      // 根据gameId获取对应的游戏URL
      const gameUrl = getGameUrlById(gameIdFromParams);
      // console.log('🎮 Game page: Using game URL from gameId', {
      //   gameId: gameIdFromParams,
      //   gameUrl,
      //   timestamp: new Date().toISOString()
      // });
      setGameUrl(gameUrl);
    } else {
      const randomUrl = getRandomGameLink();
      // console.log('🎮 Game page: Using random game URL', {
      //   randomUrl,
      //   timestamp: new Date().toISOString()
      // });
      setGameUrl(randomUrl);
    }
  }, [isLoggedIn, router, searchParams]);
  
  // 初始化悬浮按钮位置（右中上角）
  useEffect(() => {
    // console.log('🎮 Game page: Initializing floating button position');
    
    const buttonSize = window.innerWidth < 768 ? 48 : 56;
    const x = window.innerWidth - buttonSize - 20;
    const y = 100;
    
    // console.log('🎮 Game page: Button position calculated', {
    //   buttonSize,
    //   x,
    //   y,
    //   windowWidth: window.innerWidth,
    //   windowHeight: window.innerHeight,
    //   timestamp: new Date().toISOString()
    // });
    
    setButtonPosition({ x, y });
    
    // 初始化面板位置（跟随按钮）
    const panelWidth = window.innerWidth < 768 ? 320 : 280;
    const panelHeight = window.innerWidth < 768 ? 280 : 240;
    const panelX = Math.max(10, Math.min(x - panelWidth + buttonSize, window.innerWidth - panelWidth));
    const panelY = y + buttonSize + 10;
    
    // console.log('🎮 Game page: Panel position calculated', {
    //   panelWidth,
    //   panelHeight,
    //   panelX,
    //   panelY,
    //   timestamp: new Date().toISOString()
    // });
    
    setPosition({ x: panelX, y: panelY });
  }, []);

  // 确保游戏URL已设置
  useEffect(() => {
    if (!gameUrl && isLoggedIn) {
      const urlFromParams = searchParams.get('gameUrl');
      const gameIdFromParams = searchParams.get('gameId');
      
      if (urlFromParams) {
        setGameUrl(decodeURIComponent(urlFromParams));
      } else if (gameIdFromParams) {
        setGameUrl(getGameUrlById(gameIdFromParams));
      } else {
        setGameUrl(getRandomGameLink());
      }
    }
  }, [gameUrl, isLoggedIn, searchParams]);

  // 加载收藏游戏
  useEffect(() => {
    const stored = localStorage.getItem('favoriteGames');
    if (stored) {
      try {
        const favorites = JSON.parse(stored);
        setFavoriteGames(favorites);
        
        // 检查当前游戏是否已收藏
        const currentGameId = searchParams.get('gameId') || 'current';
        const isFavorited = favorites.some((game: any) => game.id === currentGameId);
        setIsCurrentGameFavorited(isFavorited);
      } catch (error) {
        console.error('Failed to parse favorite games:', error);
      }
    }
  }, [searchParams]);
  
  // 定期更新调试信息 - 已注释，需要时可取消注释
  // useEffect(() => {
  //   const interval = setInterval(() => {
  //     setDebugUpdateTrigger(prev => prev + 1);
  //   }, 500);
  //   
  //   return () => clearInterval(interval);
  // }, []);

  // 悬浮面板拖拽功能 - 移除，改为跟随按钮
  // const handlePanelMouseDown = (e: React.MouseEvent) => {
  //   if (!floatingRef.current) return;
  //   
  //   const rect = floatingRef.current.getBoundingClientRect();
  //   setDragOffset({
  //     x: e.clientX - rect.left,
  //     y: e.clientY - rect.top
  //   });
  //   setIsDragging(true);
  // };

  const handleMouseMove = (e: MouseEvent) => {
    if (isDraggingButton) {
      const deltaX = e.clientX - dragStart.x;
      const deltaY = e.clientY - dragStart.y;
      
      // 只有移动距离超过阈值才认为是拖拽
      const dragThreshold = 10;
      if (Math.abs(deltaX) > dragThreshold || Math.abs(deltaY) > dragThreshold) {
        setHasDragged(true);
        // console.log('🎮 Mouse drag detected:', {
        //   deltaX,
        //   deltaY,
        //   threshold: dragThreshold,
        //   timestamp: new Date().toISOString()
        // });
      }
      
      const newX = buttonPosition.x + deltaX;
      const newY = buttonPosition.y + deltaY;
      
      // 边界限制
      const buttonSize = window.innerWidth < 768 ? 48 : 56;
      const maxX = window.innerWidth - buttonSize;
      const maxY = window.innerHeight - buttonSize;
      
      const finalButtonX = Math.max(0, Math.min(newX, maxX));
      const finalButtonY = Math.max(0, Math.min(newY, maxY));
      
      setButtonPosition({ x: finalButtonX, y: finalButtonY });
      
      // 面板跟随按钮移动
      if (showFloatingPanel) {
        const panelWidth = window.innerWidth < 768 ? 320 : 280;
        const panelHeight = window.innerWidth < 768 ? 280 : 240;
        
        // 计算面板位置：优先显示在按钮下方，如果空间不够则显示在上方
        let panelX = finalButtonX - panelWidth + buttonSize;
        let panelY = finalButtonY + buttonSize + 10;
        
        // 确保面板完全在屏幕内
        if (panelX < 10) panelX = 10;
        if (panelX + panelWidth > window.innerWidth - 10) {
          panelX = window.innerWidth - panelWidth - 10;
        }
        
        // 如果下方空间不够，显示在上方
        if (panelY + panelHeight > window.innerHeight - 10) {
          panelY = finalButtonY - panelHeight - 10;
        }
        
        setPosition({ x: panelX, y: panelY });
      }
      
      setDragStart({ x: e.clientX, y: e.clientY });
    }
  };

  const handleTouchMove = (e: TouchEvent) => {
    // 防止页面滚动
    e.preventDefault();
    
    if (isDraggingButton) {
      const touch = e.touches[0];
      const deltaX = touch.clientX - dragStart.x;
      const deltaY = touch.clientY - dragStart.y;
      
      // 只有移动距离超过阈值才认为是拖拽
      const dragThreshold = 10;
      if (Math.abs(deltaX) > dragThreshold || Math.abs(deltaY) > dragThreshold) {
        setHasDragged(true);
        // console.log('🎮 Touch drag detected:', {
        //   deltaX,
        //   deltaY,
        //   threshold: dragThreshold,
        //   timestamp: new Date().toISOString()
        // });
      }
      
      const newX = buttonPosition.x + deltaX;
      const newY = buttonPosition.y + deltaY;
      
      // 边界限制
      const buttonSize = window.innerWidth < 768 ? 48 : 56;
      const maxX = window.innerWidth - buttonSize;
      const maxY = window.innerHeight - buttonSize;
      
      const finalButtonX = Math.max(0, Math.min(newX, maxX));
      const finalButtonY = Math.max(0, Math.min(newY, maxY));
      
      setButtonPosition({ x: finalButtonX, y: finalButtonY });
      
      // 面板跟随按钮移动
      if (showFloatingPanel) {
        const panelWidth = window.innerWidth < 768 ? 320 : 280;
        const panelHeight = window.innerWidth < 768 ? 280 : 240;
        
        // 计算面板位置：优先显示在按钮下方，如果空间不够则显示在上方
        let panelX = finalButtonX - panelWidth + buttonSize;
        let panelY = finalButtonY + buttonSize + 10;
        
        // 确保面板完全在屏幕内
        if (panelX < 10) panelX = 10;
        if (panelX + panelWidth > window.innerWidth - 10) {
          panelX = window.innerWidth - panelWidth - 10;
        }
        
        // 如果下方空间不够，显示在上方
        if (panelY + panelHeight > window.innerHeight - 10) {
          panelY = finalButtonY - panelHeight - 10;
        }
        
        setPosition({ x: panelX, y: panelY });
      }
      
      setDragStart({ x: touch.clientX, y: touch.clientY });
    }
  };

  const handleMouseUp = () => {
    // console.log('🎮 Mouse up event:', {
    //   isDraggingButton,
    //   hasDragged,
    //   timestamp: new Date().toISOString()
    // });
    
    setIsDraggingButton(false);
    // 延迟重置拖拽标记，避免与点击事件冲突
    setTimeout(() => {
      setHasDragged(false);
    }, 100);
  };

  const handleTouchEnd = () => {
    // console.log('🎮 Touch end event:', {
    //   isDraggingButton,
    //   hasDragged,
    //   timestamp: new Date().toISOString()
    // });
    
    setIsDraggingButton(false);
    // 延迟重置拖拽标记，避免与点击事件冲突
    setTimeout(() => {
      setHasDragged(false);
    }, 100);
  };

  useEffect(() => {
    if (isDraggingButton) {
      document.addEventListener('mousemove', handleMouseMove);
      document.addEventListener('mouseup', handleMouseUp);
      // 对于 touchmove，我们需要 passive: false 来允许 preventDefault
      document.addEventListener('touchmove', handleTouchMove, { passive: false });
      document.addEventListener('touchend', handleTouchEnd);
      
      return () => {
        document.removeEventListener('mousemove', handleMouseMove);
        document.removeEventListener('mouseup', handleMouseUp);
        document.removeEventListener('touchmove', handleTouchMove);
        document.removeEventListener('touchend', handleTouchEnd);
      };
    }
  }, [isDraggingButton, buttonPosition, showFloatingPanel]);

  // iframe加载完成
  const handleIframeLoad = () => {
    // console.log('🎮 Game page: Iframe loaded successfully', {
    //   gameUrl,
    //   timestamp: new Date().toISOString()
    // });
    setIsLoading(false);
  };

  // 刷新游戏
  const handleRefresh = () => {
    // console.log('🎮 Game page: Refreshing game', {
    //   currentRefreshKey: refreshKey,
    //   timestamp: new Date().toISOString()
    // });
    setIsLoading(true);
    setRefreshKey(prev => prev + 1);
  };

  // 切换全屏
  const toggleFullscreen = () => {
    // console.log('🎮 Game page: Toggling fullscreen', {
    //   currentFullscreen: isFullscreen,
    //   timestamp: new Date().toISOString()
    // });
    
    if (!document.fullscreenElement) {
      iframeRef.current?.requestFullscreen();
      setIsFullscreen(true);
    } else {
      document.exitFullscreen();
      setIsFullscreen(false);
    }
  };

  // 返回平台
  const handleBackToPlatform = (e?: React.MouseEvent) => {
    // 防止事件冒泡
    if (e) {
      e.preventDefault();
      e.stopPropagation();
    }
    
    // console.log('🎮 Game page: Back to platform requested', {
    //   showExitConfirm,
    //   currentUrl: window.location.href,
    //   referrer: document.referrer,
    //   timestamp: new Date().toISOString()
    // });
    
    // 防止重复触发
    if (showExitConfirm) return;
    
    setShowExitConfirm(true);
  };

  // 确认退出游戏
  const handleConfirmExit = () => {
    // console.log('🎮 Game page: Exit confirmed, navigating back');
    
    // 获取返回URL和滚动位置
    const returnUrl = sessionStorage.getItem('gamePageReturnUrl');
    const savedScrollPosition = sessionStorage.getItem('gamePageScrollPosition');
    const currentUrl = window.location.href;
    
    // console.log('🎮 Game page: Exit navigation info', {
    //   returnUrl,
    //   savedScrollPosition,
    //   currentUrl,
    //   referrer: document.referrer,
    //   timestamp: new Date().toISOString()
    // });
    
    // 清除确认对话框
    setShowExitConfirm(false);
    
    // 确保返回时能正确恢复滚动位置
    if (returnUrl) {
      // console.log('🎮 Game page: Returning to saved URL:', returnUrl);
      
      // 设置返回标记，确保leaderboard页面知道需要恢复滚动位置
      sessionStorage.setItem('shouldRestoreScrollPosition', 'true');
      
      // 如果是完整URL，提取路径部分
      const urlPath = returnUrl.startsWith('http') 
        ? returnUrl.replace(window.location.origin, '') 
        : returnUrl;
      
      router.push(urlPath);
    } else {
      // console.log('🎮 Game page: No return URL, going to home');
      router.push(`/${locale}/`);
    }
  };

  // 充值
  const handleDeposit = () => {
    router.push(`/${locale}/wallet`);
  };

  // 奖励
  const handleRewards = () => {
    router.push(`/${locale}/rewards`);
  };

  // 切换静音
  const toggleMute = () => {
    // console.log('🎮 Game page: Toggling mute', {
    //   currentMuted: isMuted,
    //   timestamp: new Date().toISOString()
    // });
    setIsMuted(!isMuted);
  };

  // 收藏/取消收藏当前游戏
  const toggleFavorite = () => {
    // console.log('🎮 Game page: Toggling favorite', {
    //   currentFavorited: isCurrentGameFavorited,
    //   timestamp: new Date().toISOString()
    // });
    
    const currentGameId = searchParams.get('gameId') || 'current';
    const currentGameName = searchParams.get('gameName') || 'Current Game';
    const currentGameUrl = gameUrl;

    if (isCurrentGameFavorited) {
      // 取消收藏
      const updatedFavorites = favoriteGames.filter(game => game.id !== currentGameId);
      setFavoriteGames(updatedFavorites);
      setIsCurrentGameFavorited(false);
      localStorage.setItem('favoriteGames', JSON.stringify(updatedFavorites));
    } else {
      // 添加收藏
      const newFavorite = {
        id: currentGameId,
        name: currentGameName,
        url: currentGameUrl,
        cover: '/images/game-placeholder.jpg',
        provider: 'Current Provider',
        addedAt: new Date().toISOString()
      };
      const updatedFavorites = [newFavorite, ...favoriteGames];
      setFavoriteGames(updatedFavorites);
      setIsCurrentGameFavorited(true);
      localStorage.setItem('favoriteGames', JSON.stringify(updatedFavorites));
    }
  };

  // 切换悬浮面板
  const toggleFloatingPanel = () => {
    const newShowPanel = !showFloatingPanel;
    
    // console.log('🎮 Toggling floating panel:', {
    //   currentState: showFloatingPanel,
    //   newState: newShowPanel,
    //   buttonPosition,
    //   timestamp: new Date().toISOString()
    // });
    
    setShowFloatingPanel(newShowPanel);
    
    // 如果显示面板，计算面板位置跟随按钮
    if (newShowPanel) {
      const panelWidth = window.innerWidth < 768 ? 320 : 280;
      const panelHeight = window.innerWidth < 768 ? 280 : 240;
      
      // 计算面板位置：优先显示在按钮下方，如果空间不够则显示在上方
      let panelX = buttonPosition.x - panelWidth + (window.innerWidth < 768 ? 48 : 56);
      let panelY = buttonPosition.y + (window.innerWidth < 768 ? 48 : 56) + 10;
      
      // 确保面板完全在屏幕内
      if (panelX < 10) panelX = 10;
      if (panelX + panelWidth > window.innerWidth - 10) {
        panelX = window.innerWidth - panelWidth - 10;
      }
      
      // 如果下方空间不够，显示在上方
      if (panelY + panelHeight > window.innerHeight - 10) {
        panelY = buttonPosition.y - panelHeight - 10;
      }
      
      // console.log('🎮 Panel position calculated:', {
      //   panelX,
      //   panelY,
      //   panelWidth,
      //   panelHeight,
      //   buttonPosition,
      //   windowSize: { width: window.innerWidth, height: window.innerHeight },
      //   timestamp: new Date().toISOString()
      // });
      
      setPosition({ x: panelX, y: panelY });
    }
  };

     return (
     <div className="fixed inset-0 bg-black overflow-hidden z-50">
               {/* 调试信息显示 - 已注释，需要时可取消注释 */}
        {/* <div className="fixed top-0 left-0 z-60 bg-black/80 text-white p-2 text-xs font-mono">
          <div>Game Page Debug</div>
          <div>Scroll: {window.scrollY}px</div>
          <div>Saved: {sessionStorage.getItem('gamePageScrollPosition') || 'none'}</div>
          <div>Return URL: {sessionStorage.getItem('gamePageReturnUrl') || 'none'}</div>
          <div>URL: {window.location.pathname}</div>
          <div>Update: {debugUpdateTrigger}</div>
        </div> */}

      {/* 游戏加载动画 */}
      {isLoading && (
        <div className="absolute inset-0 bg-gradient-to-br from-purple-900 via-blue-900 to-black flex items-center justify-center z-50">
          <div className="text-center">
            <div className="relative mb-8">
              <div className="animate-spin rounded-full h-20 w-20 border-4 border-transparent border-t-yellow-400 border-r-yellow-400 mx-auto"></div>
              <div className="absolute inset-0 rounded-full h-20 w-20 border-4 border-transparent border-b-purple-400 border-l-purple-400 animate-spin mx-auto" style={{ animationDirection: 'reverse', animationDuration: '1s' }}></div>
            </div>
            <div className="space-y-3">
              <p className="text-white text-xl font-semibold">Loading Game...</p>
              <p className="text-purple-300 text-sm">Preparing your gaming experience</p>
              <div className="flex items-center justify-center gap-2">
                <div className="w-2 h-2 bg-yellow-400 rounded-full animate-bounce"></div>
                <div className="w-2 h-2 bg-purple-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                <div className="w-2 h-2 bg-blue-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
              </div>
            </div>
          </div>
        </div>
      )}
      
      {/* 游戏iframe */}
      {gameUrl && (
        <iframe
          ref={iframeRef}
          key={refreshKey}
          src={gameUrl}
          className="w-full h-full border-0"
          sandbox="allow-scripts allow-same-origin allow-forms allow-popups allow-popups-to-escape-sandbox"
          onLoad={handleIframeLoad}
          title="Game"
        />
      )}
      
      
      
      {/* 静音按钮 */}
      <button
        onClick={toggleMute}
        className="fixed top-4 right-4 z-40 w-10 h-10 bg-black/60 backdrop-blur-md text-white rounded-full flex items-center justify-center hover:bg-black/80 transition-all duration-200"
      >
        {isMuted ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5" />}
      </button>
      
             {/* 可拖拽悬浮功能组 */}
      {showFloatingPanel && (
        <div
          ref={floatingRef}
          className={`fixed z-40 bg-gradient-to-br from-black/80 via-gray-900/80 to-black/80 backdrop-blur-xl rounded-3xl border border-white/30 shadow-[0_18px_42px_-16px_rgba(0,0,0,.65)]-2xl panel-slide-in`}
          style={{
            left: position.x,
            top: position.y,
            transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
            boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.3), 0 10px 10px -5px rgba(0, 0, 0, 0.2)'
          }}
        >
          {/* 功能按钮组 */}
          <div className="p-3 sm:p-4 space-y-4 sm:space-y-5">
            
            {/* 游戏控制区域 - 紧凑型布局 */}
            <div className="space-y-2">
              <div className="text-xs text-white/60 font-medium px-1 mb-2">GAME CONTROL</div>
              <div className="grid grid-cols-2 gap-2">
                <button
                  onClick={handleDeposit}
                  className="flex items-center gap-2 p-2.5 bg-gradient-to-r from-emerald-500 to-green-600 text-white rounded-lg hover:from-emerald-600 hover:to-green-700 transition-all duration-300 hover:scale-105 hover:shadow-[0_18px_42px_-16px_rgba(0,0,0,.65)]"
                >
                  <div className="w-5 h-5 bg-white/20 rounded-md flex items-center justify-center">
                    <DollarSign className="w-3 h-3" />
                  </div>
                  <span className="text-xs font-semibold">Deposit</span>
                </button>
                <button
                  onClick={handleRewards}
                  className="flex items-center gap-2 p-2.5 bg-gradient-to-r from-amber-500 to-orange-600 text-white rounded-lg hover:from-amber-600 hover:to-orange-700 transition-all duration-300 hover:scale-105 hover:shadow-[0_18px_42px_-16px_rgba(0,0,0,.65)]"
                >
                  <div className="w-5 h-5 bg-white/20 rounded-md flex items-center justify-center">
                    <Gift className="w-3 h-3" />
                  </div>
                  <span className="text-xs font-semibold">Rewards</span>
                </button>
                <button
                  onClick={handleRefresh}
                  disabled={isLoading}
                  className="flex items-center gap-2 p-2.5 bg-gradient-to-r from-blue-500 to-indigo-600 text-white rounded-lg hover:from-blue-600 hover:to-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 hover:scale-105 hover:shadow-[0_18px_42px_-16px_rgba(0,0,0,.65)]"
                >
                  <div className="w-5 h-5 bg-white/20 rounded-md flex items-center justify-center">
                    <RefreshCw className={`w-3 h-3 ${isLoading ? 'animate-spin' : ''}`} />
                  </div>
                  <span className="text-xs font-semibold">Refresh</span>
                </button>
                <button
                  onClick={handleBackToPlatform}
                  className="flex items-center gap-2 p-2.5 bg-gradient-to-r from-red-500 to-pink-600 text-white rounded-lg hover:from-red-600 hover:to-pink-700 transition-all duration-300 hover:scale-105 hover:shadow-[0_18px_42px_-16px_rgba(0,0,0,.65)]"
                >
                  <div className="w-5 h-5 bg-white/20 rounded-md flex items-center justify-center">
                    <ArrowLeft className="w-3 h-3" />
                  </div>
                  <span className="text-xs font-semibold">Exit</span>
                </button>
              </div>
            </div>

            {/* 分隔线 */}
            <div className="h-px bg-gradient-to-r from-transparent via-white/20 to-transparent"></div>

            {/* 游戏发现区域 - 卡片式布局 */}
            <div className="space-y-2">
              <div className="text-xs text-white/60 font-medium px-1 mb-2">DISCOVER GAMES</div>
              <div className="space-y-2">
                {/* 热门游戏 - 横向卡片 */}
                <button
                  onClick={() => {
                    setShowQuickSwitch(true);
                    setQuickSwitchInitialTab('popular');
                  }}
                  className="w-full flex items-center gap-3 p-3 bg-gradient-to-r from-orange-500/20 to-red-600/20 border border-orange-500/30 text-white rounded-xl hover:from-orange-500/30 hover:to-red-600/30 transition-all duration-300 hover:scale-105 hover:shadow-[0_18px_42px_-16px_rgba(0,0,0,.65)]"
                >
                  <div className="w-8 h-8 bg-gradient-to-r from-orange-500 to-red-600 rounded-lg flex items-center justify-center">
                    <Flame className="w-4 h-4" />
                  </div>
                  <div className="text-left flex-1">
                    <div className="text-sm font-semibold">Popular Games</div>
                    <div className="text-xs text-white/70">Trending now</div>
                  </div>
                  <div className="w-6 h-6 bg-white/10 rounded-full flex items-center justify-center">
                    <ArrowRight className="w-3 h-3" />
                  </div>
                </button>

                {/* 最近游戏 - 横向卡片 */}
                <button
                  onClick={() => {
                    setShowQuickSwitch(true);
                    setQuickSwitchInitialTab('recent');
                  }}
                  className="w-full flex items-center gap-3 p-3 bg-gradient-to-r from-cyan-500/20 to-blue-600/20 border border-cyan-500/30 text-white rounded-xl hover:from-cyan-500/30 hover:to-blue-600/30 transition-all duration-300 hover:scale-105 hover:shadow-[0_18px_42px_-16px_rgba(0,0,0,.65)]"
                >
                  <div className="w-8 h-8 bg-gradient-to-r from-cyan-500 to-blue-600 rounded-lg flex items-center justify-center">
                    <Clock className="w-4 h-4" />
                  </div>
                  <div className="text-left flex-1">
                    <div className="text-sm font-semibold">Recent Games</div>
                    <div className="text-xs text-white/70">Recently played</div>
                  </div>
                  <div className="w-6 h-6 bg-white/10 rounded-full flex items-center justify-center">
                    <ArrowRight className="w-3 h-3" />
                  </div>
                </button>

                {/* 收藏夹 - 横向卡片 */}
                <button
                  onClick={() => {
                    setShowQuickSwitch(true);
                    setQuickSwitchInitialTab('favorites');
                  }}
                  className="w-full flex items-center gap-3 p-3 bg-gradient-to-r from-purple-500/20 to-indigo-600/20 border border-purple-500/30 text-white rounded-xl hover:from-purple-500/30 hover:to-indigo-600/30 transition-all duration-300 hover:scale-105 hover:shadow-[0_18px_42px_-16px_rgba(0,0,0,.65)]"
                >
                  <div className="w-8 h-8 bg-gradient-to-r from-purple-500 to-indigo-600 rounded-lg flex items-center justify-center">
                    <Bookmark className="w-4 h-4" />
                  </div>
                  <div className="text-left flex-1">
                    <div className="text-sm font-semibold">Favorites</div>
                    <div className="text-xs text-white/70">{favoriteGames.length} saved games</div>
                  </div>
                  <div className="w-6 h-6 bg-white/10 rounded-full flex items-center justify-center">
                    <ArrowRight className="w-3 h-3" />
                  </div>
                </button>
              </div>
            </div>

            {/* 分隔线 */}
            <div className="h-px bg-gradient-to-r from-transparent via-white/20 to-transparent"></div>

            {/* 个人操作区域 - 突出显示 */}
            <div className="space-y-2">
              <div className="text-xs text-white/60 font-medium px-1 mb-2">CURRENT GAME</div>
              <button
                onClick={toggleFavorite}
                className={`w-full flex items-center gap-3 p-3 rounded-xl transition-all duration-300 hover:scale-105 hover:shadow-[0_18px_42px_-16px_rgba(0,0,0,.65)] ${
                  isCurrentGameFavorited 
                    ? 'bg-gradient-to-r from-red-500/30 to-pink-600/30 border border-red-500/50 text-white hover:from-red-500/40 hover:to-pink-600/40' 
                    : 'bg-gradient-to-r from-gray-500/20 to-gray-600/20 border border-gray-500/30 text-white hover:from-gray-500/30 hover:to-gray-600/30'
                }`}
              >
                <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${
                  isCurrentGameFavorited 
                    ? 'bg-gradient-to-r from-red-500 to-pink-600' 
                    : 'bg-gradient-to-r from-gray-500 to-gray-600'
                }`}>
                  <Heart className={`w-4 h-4 ${isCurrentGameFavorited ? 'fill-current' : ''}`} />
                </div>
                <div className="text-left flex-1">
                  <div className="text-sm font-semibold">
                    {isCurrentGameFavorited ? 'Remove from Favorites' : 'Add to Favorites'}
                  </div>
                  <div className="text-xs text-white/70">
                    {isCurrentGameFavorited ? 'Click to unfavorite' : 'Save this game'}
                  </div>
                </div>
                <div className="w-6 h-6 bg-white/10 rounded-full flex items-center justify-center">
                  {isCurrentGameFavorited ? (
                    <Check className="w-3 h-3 text-green-400" />
                  ) : (
                    <Plus className="w-3 h-3" />
                  )}
                </div>
              </button>
            </div>
          </div>
        </div>
      )}
      
      {/* 悬浮切换按钮 - 可拖拽 */}
      <div 
        ref={buttonRef}
        className="fixed z-40 select-none touch-none"
        style={{
          left: buttonPosition.x,
          top: buttonPosition.y,
          transform: isDraggingButton ? 'scale(1.15)' : 'scale(1)',
          transition: isDraggingButton ? 'none' : 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
          cursor: isDraggingButton ? 'grabbing' : 'grab',
          userSelect: 'none',
          WebkitUserSelect: 'none',
          MozUserSelect: 'none',
          msUserSelect: 'none',
          touchAction: 'none',
          WebkitTouchCallout: 'none',
          WebkitTapHighlightColor: 'transparent'
        }}
        onMouseDown={(e) => {
          e.preventDefault();
          e.stopPropagation();
          
          // console.log('🎮 Mouse down on floating button:', {
          //   clientX: e.clientX,
          //   clientY: e.clientY,
          //   timestamp: new Date().toISOString()
          // });
          
          setDragStart({ x: e.clientX, y: e.clientY });
          setDragStartTime(Date.now());
          setIsDraggingButton(true);
          setHasDragged(false);
        }}
        onTouchStart={(e) => {
          // 在移动设备上，touchstart 默认是被动的，不能调用 preventDefault
          // 我们通过 CSS 的 touch-action: none 来防止默认行为
          e.stopPropagation();
          
          const touch = e.touches[0];
          // console.log('🎮 Touch start on floating button:', {
          //   clientX: touch.clientX,
          //   clientY: touch.clientY,
          //   timestamp: new Date().toISOString()
          // });
          
          setDragStart({ x: touch.clientX, y: touch.clientY });
          setDragStartTime(Date.now());
          setIsDraggingButton(true);
          setHasDragged(false);
        }}
      >
        <button
          onClick={(e) => {
            // 检查是否为点击（时间短且没有拖拽）
            const clickDuration = Date.now() - dragStartTime;
            const isClick = clickDuration < 300 && !hasDragged && !isDraggingButton;
            
            // console.log('🎮 Floating button click event:', {
            //   clickDuration,
            //   hasDragged,
            //   isDraggingButton,
            //   isClick,
            //   timestamp: new Date().toISOString()
            // });
            
            if (isClick) {
              // 切换悬浮面板
              toggleFloatingPanel();
            }
          }}
          onTouchEnd={(e) => {
            // 检查是否为点击（时间短且没有拖拽）
            const clickDuration = Date.now() - dragStartTime;
            const isClick = clickDuration < 300 && !hasDragged && !isDraggingButton;
            
            // console.log('🎮 Floating button touch end event:', {
            //   clickDuration,
            //   hasDragged,
            //   isDraggingButton,
            //   isClick,
            //   timestamp: new Date().toISOString()
            // });
            
            if (isClick) {
              // 切换悬浮面板
              toggleFloatingPanel();
            }
          }}
          className={`w-12 h-12 sm:w-16 sm:h-16 bg-gradient-to-br from-blue-600 via-purple-600 to-indigo-600 rounded-xl sm:rounded-2xl shadow-[0_18px_42px_-16px_rgba(0,0,0,.65)]-2xl hover:shadow-[0_18px_42px_-16px_rgba(0,0,0,.65)]-3xl transition-all duration-300 flex items-center justify-center text-white ${
            showFloatingPanel ? 'ring-2 ring-white/40 ring-offset-2 ring-offset-black/20 floating-button-active' : ''
          } ${isDraggingButton ? 'shadow-[0_18px_42px_-16px_rgba(0,0,0,.65)]-3xl' : ''} hover:scale-110`}
          title={`${showFloatingPanel ? 'Hide' : 'Show'} Floating Panel (Drag to move) - Pos: ${Math.round(buttonPosition.x)}, ${Math.round(buttonPosition.y)} - Dragging: ${isDraggingButton}`}
        >
          <Star className="w-5 h-5 sm:w-7 sm:h-7" />
        </button>
      </div>
      
      {/* 游戏快速切换弹窗 */}
      {showQuickSwitch && (
        <GameQuickSwitch onClose={() => setShowQuickSwitch(false)} initialTab={quickSwitchInitialTab} />
      )}
      
      {/* 退出确认对话框 */}
      <ConfirmDialog
        isOpen={showExitConfirm}
        onClose={() => setShowExitConfirm(false)}
        onConfirm={handleConfirmExit}
        title="Exit Game"
        message="Are you sure you want to exit the game? Your progress may be lost."
        confirmText="Exit"
        cancelText="Continue Playing"
        type="warning"
      />
    </div>
  );
}