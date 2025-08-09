/**
 * 导航栈管理工具
 * 用于处理多层页面导航和滚动位置恢复
 */

export interface NavigationStackItem {
  url: string;
  scrollPosition: string;
  timestamp?: number;
}

export interface NavigationStack {
  homepage?: NavigationStackItem;
  leaderboard?: NavigationStackItem;
  [key: string]: NavigationStackItem | undefined;
}

export class NavigationStackManager {
  private static readonly STACK_KEY = 'navigationStack';
  private static readonly RETURN_URL_KEY = 'gamePageReturnUrl';
  private static readonly SCROLL_POSITION_KEY = 'gamePageScrollPosition';

  /**
   * 保存当前页面到导航栈
   */
  static saveCurrentPage(pageKey: string, url?: string, scrollPosition?: number): void {
    try {
      const currentUrl = url || window.location.href;
      const currentScrollPosition = scrollPosition !== undefined ? scrollPosition : window.scrollY;
      
      // 获取现有栈
      const existingStack = this.getNavigationStack();
      
      // 添加/更新当前页面
      const updatedStack: NavigationStack = {
        ...existingStack,
        [pageKey]: {
          url: currentUrl,
          scrollPosition: currentScrollPosition.toString(),
          timestamp: Date.now()
        }
      };
      
      // 保存更新后的栈
      sessionStorage.setItem(this.STACK_KEY, JSON.stringify(updatedStack));
      
      console.log(`🎯 Navigation Stack: Saved ${pageKey}`, {
        url: currentUrl,
        scrollPosition: currentScrollPosition,
        fullStack: updatedStack
      });
    } catch (error) {
      console.error('Error saving to navigation stack:', error);
    }
  }

  /**
   * 获取导航栈
   */
  static getNavigationStack(): NavigationStack {
    try {
      const stackData = sessionStorage.getItem(this.STACK_KEY);
      return stackData ? JSON.parse(stackData) : {};
    } catch (error) {
      console.error('Error parsing navigation stack:', error);
      return {};
    }
  }

  /**
   * 设置游戏页面的返回目标
   */
  static setGameReturnTarget(url: string, scrollPosition: string): void {
    sessionStorage.setItem(this.RETURN_URL_KEY, url);
    sessionStorage.setItem(this.SCROLL_POSITION_KEY, scrollPosition);
    
    console.log('🎯 Game return target set:', { url, scrollPosition });
  }

  /**
   * 获取游戏页面的返回目标
   */
  static getGameReturnTarget(): { url: string | null; scrollPosition: string | null } {
    return {
      url: sessionStorage.getItem(this.RETURN_URL_KEY),
      scrollPosition: sessionStorage.getItem(this.SCROLL_POSITION_KEY)
    };
  }

  /**
   * 处理从游戏页面返回
   */
  static handleGameReturn(): { url: string; scrollPosition: string } | null {
    const returnTarget = this.getGameReturnTarget();
    
    if (returnTarget.url && returnTarget.scrollPosition) {
      console.log('🎯 Game return:', returnTarget);
      return {
        url: returnTarget.url,
        scrollPosition: returnTarget.scrollPosition
      };
    }
    
    return null;
  }

  /**
   * 处理从 leaderboard 返回到首页
   */
  static handleLeaderboardReturn(): { url: string; scrollPosition: string } | null {
    const stack = this.getNavigationStack();
    
    if (stack.homepage) {
      console.log('🎯 Leaderboard -> Homepage:', stack.homepage);
      
      // 设置首页恢复信息
      this.setGameReturnTarget(stack.homepage.url, stack.homepage.scrollPosition);
      
      // 清除导航栈
      this.clearNavigationStack();
      
      return {
        url: stack.homepage.url,
        scrollPosition: stack.homepage.scrollPosition
      };
    }
    
    return null;
  }

  /**
   * 处理从游戏页面返回到 leaderboard
   */
  static handleGameReturnToLeaderboard(): { url: string; scrollPosition: string } | null {
    const stack = this.getNavigationStack();
    
    if (stack.leaderboard) {
      console.log('🎯 Game -> Leaderboard:', stack.leaderboard);
      
      // 设置 leaderboard 恢复信息
      this.setGameReturnTarget(stack.leaderboard.url, stack.leaderboard.scrollPosition);
      
      return {
        url: stack.leaderboard.url,
        scrollPosition: stack.leaderboard.scrollPosition
      };
    }
    
    return null;
  }

  /**
   * 清除导航栈
   */
  static clearNavigationStack(): void {
    sessionStorage.removeItem(this.STACK_KEY);
    console.log('🎯 Navigation stack cleared');
  }

  /**
   * 清除所有导航相关数据
   */
  static clearAll(): void {
    sessionStorage.removeItem(this.STACK_KEY);
    sessionStorage.removeItem(this.RETURN_URL_KEY);
    sessionStorage.removeItem(this.SCROLL_POSITION_KEY);
    console.log('🎯 All navigation data cleared');
  }

  /**
   * 检查当前页面是否是返回目标
   */
  static isReturnTarget(currentUrl?: string): boolean {
    const url = currentUrl || window.location.href;
    const returnTarget = this.getGameReturnTarget();
    
    if (!returnTarget.url) return false;
    
    // 精确匹配或忽略URL参数的匹配
    return returnTarget.url === url || 
           returnTarget.url.split('?')[0] === url.split('?')[0];
  }
}
