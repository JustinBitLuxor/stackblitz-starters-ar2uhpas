# Game 系统迁移指南

## 📋 概述

本指南详细说明如何将现有组件从分散的 Game 系统迁移到新的标准化架构。

## 🎯 新架构优势

### ✅ 标准化后的架构
```
types/game.ts          # 统一类型定义
lib/gameMock.ts         # 统一 Mock API
stores/gameStore.ts     # 集中状态管理
hooks/useGame.ts        # 兼容性 Hook
contexts/GameProviderNew.tsx  # 简化 Provider
```

### 🔄 与现有系统对比

| 方面 | 旧系统 ❌ | 新系统 ✅ |
|------|----------|----------|
| 类型定义 | 3个不同接口 | 统一 `types/game.ts` |
| 数据获取 | 分散在多个文件 | 统一 `lib/gameMock.ts` |
| 状态管理 | 4+ 个不同 Store | 单一 `gameStore.ts` |
| 组件接口 | 不一致 | 兼容性 Hook |

## 🚀 迁移步骤

### Step 1: 导入新的 Hook

**旧代码:**
```typescript
// 旧的导入方式
import { useCategoryStore } from '@/stores/categoryStore';
import { useHomePageStore } from '@/stores/homePageStore';
import { getGamesByCategory } from '@/utils/gameData';
```

**新代码:**
```typescript
// 新的统一导入
import { useGame, useGameList, useGameCategories } from '@/hooks/useGame';
```

### Step 2: 更新组件状态管理

**旧代码:**
```typescript
function GameList() {
  const { activeCategory, gamesCache, getGamesForCategory } = useCategoryStore();
  const { allGames } = useHomePageStore();
  
  const games = getGamesForCategory(activeCategory);
  
  // 复杂的数据获取逻辑...
}
```

**新代码:**
```typescript
function GameList() {
  const { 
    games, 
    isLoading, 
    activeCategory, 
    setActiveCategory 
  } = useGameList();
  
  // 数据自动加载，无需手动处理
}
```

### Step 3: 更新类型导入

**旧代码:**
```typescript
// 可能来自不同文件的类型
import { Game } from '@/utils/gameData';
import { Game as GameType } from '@/types/index';
```

**新代码:**
```typescript
// 统一的类型导入
import type { Game, GameDetails, GameFilters } from '@/types/game';
```

### Step 4: 更新数据获取方式

**旧代码:**
```typescript
// 直接调用 utils 函数
import { getGameById, loadGamesByProvider } from '@/utils/gameData';

const gameDetails = await getGameById(gameId);
const providerGames = await loadGamesByProvider(provider);
```

**新代码:**
```typescript
// 通过 Hook 获取数据
const { getGameById, getGamesByProvider } = useGame();

const gameDetails = await getGameById(gameId);
const providerGames = getGamesByProvider(provider);
```

## 📝 具体组件迁移示例

### 1. GameList 组件迁移

**迁移前:**
```typescript
// components/games/GameList.tsx
import { useCategoryStore } from '@/stores/categoryStore';
import { Game } from '@/utils/gameData';

export default function GameList() {
  const {
    activeCategory,
    gamesCache,
    getGamesForCategory,
    isCategoryLoading,
    searchQuery,
    selectedProvider,
    sortBy
  } = useCategoryStore();

  const games = getGamesForCategory(activeCategory);
  const isLoading = isCategoryLoading(activeCategory);

  // 复杂的筛选逻辑...
  
  return (
    <div className="grid grid-cols-3 gap-3">
      {games.map(game => (
        <GameCard key={game.id} game={game} />
      ))}
    </div>
  );
}
```

**迁移后:**
```typescript
// components/games/GameList.tsx
import { useGameList } from '@/hooks/useGame';
import type { Game } from '@/types/game';

export default function GameList() {
  const {
    games,
    isLoading,
    hasMore,
    loadMoreGames,
    activeCategory,
    searchQuery,
    sortBy
  } = useGameList();

  return (
    <div className="grid grid-cols-3 gap-3">
      {games.map(game => (
        <GameCard key={game.id} game={game} />
      ))}
      {hasMore && (
        <button onClick={loadMoreGames} disabled={isLoading}>
          {isLoading ? '加载中...' : '加载更多'}
        </button>
      )}
    </div>
  );
}
```

### 2. GameCard 组件迁移

**迁移前:**
```typescript
// components/games/GameCard.tsx
interface GameCardProps {
  id: string;
  name: string;
  cover: string;
  providerName: string;
  // ... 其他属性
}

export default function GameCard(props: GameCardProps) {
  const [isFavorite, setIsFavorite] = useState(false);
  
  // 手动管理收藏状态...
  
  return <div>...</div>;
}
```

**迁移后:**
```typescript
// components/games/GameCard.tsx
import type { Game } from '@/types/game';
import { useGame } from '@/hooks/useGame';

interface GameCardProps {
  game: Game;
}

export default function GameCard({ game }: GameCardProps) {
  const { isGameFavorited, toggleFavorite } = useGame();
  
  const isFavorite = isGameFavorited(game.id);
  
  const handleToggleFavorite = () => {
    toggleFavorite(game.id);
  };
  
  return <div>...</div>;
}
```

### 3. 游戏详情页面迁移

**迁移前:**
```typescript
// app/[locale]/game/[id]/page.tsx
import { getGameDetailsById } from '@/utils/gameData';

export default function GameDetailPage({ params }: { params: { id: string } }) {
  const [gameDetails, setGameDetails] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  
  useEffect(() => {
    const loadDetails = async () => {
      setIsLoading(true);
      try {
        const details = await getGameDetailsById(params.id);
        setGameDetails(details);
      } catch (error) {
        console.error(error);
      } finally {
        setIsLoading(false);
      }
    };
    
    loadDetails();
  }, [params.id]);
  
  if (isLoading) return <div>Loading...</div>;
  if (!gameDetails) return <div>Game not found</div>;
  
  return <div>{/* 游戏详情 */}</div>;
}
```

**迁移后:**
```typescript
// app/[locale]/game/[id]/page.tsx
import { useGameDetails } from '@/hooks/useGame';

export default function GameDetailPage({ params }: { params: { id: string } }) {
  const { 
    details, 
    isLoading, 
    isFavorited, 
    toggleFavorite, 
    addToRecent 
  } = useGameDetails(params.id);
  
  useEffect(() => {
    if (details) {
      addToRecent(); // 自动添加到最近游戏
    }
  }, [details, addToRecent]);
  
  if (isLoading) return <div>Loading...</div>;
  if (!details) return <div>Game not found</div>;
  
  return (
    <div>
      <h1>{details.name}</h1>
      <button onClick={toggleFavorite}>
        {isFavorited ? '取消收藏' : '收藏'}
      </button>
      {/* 其他游戏详情 */}
    </div>
  );
}
```

## 🔧 常见问题和解决方案

### Q1: 如何处理现有的缓存逻辑？
**A:** 新的 `gameStore` 内置了智能缓存，包括：
- 自动数据缓存和过期管理
- 分页数据的智能合并
- 用户偏好的持久化存储

### Q2: 如何保持与现有API的兼容性？
**A:** 使用兼容性 Hook：
```typescript
// 旧组件可以继续使用现有接口
const { gameData, filters, pagination } = useGame();

// 新组件可以使用完整功能
const gameStore = useGameStoreRaw();
```

### Q3: 如何处理搜索和筛选？
**A:** 新系统提供统一的筛选接口：
```typescript
const { 
  setActiveCategory, 
  setSearchQuery, 
  applyFilters, 
  clearFilters 
} = useGame();

// 应用多个筛选条件
applyFilters({
  category: 'slots',
  provider: 'Pragmatic Play',
  search: 'dragon',
  sortBy: 'popularity'
});
```

### Q4: 如何测试迁移后的功能？
**A:** 访问测试页面验证功能：
```
http://localhost:3001/en/game-test
```

## 📊 迁移检查清单

### 基础架构 ✅
- [x] 创建统一类型定义 (`types/game.ts`)
- [x] 创建 Mock API (`lib/gameMock.ts`)
- [x] 创建 Zustand Store (`stores/gameStore.ts`)
- [x] 创建兼容性 Hook (`hooks/useGame.ts`)
- [x] 创建简化 Provider (`contexts/GameProviderNew.tsx`)

### 组件迁移 🔄
- [ ] 迁移 `GameList` 组件
- [ ] 迁移 `GameCard` 组件
- [ ] 迁移游戏详情页面
- [ ] 迁移搜索组件
- [ ] 迁移筛选组件

### 测试验证 📋
- [x] 创建测试页面 (`app/[locale]/game-test/page.tsx`)
- [ ] 验证数据获取功能
- [ ] 验证筛选和搜索功能
- [ ] 验证收藏功能
- [ ] 验证分页功能

### 清理工作 🧹
- [ ] 逐步移除旧的 Store 文件
- [ ] 更新导入引用
- [ ] 清理未使用的工具函数
- [ ] 更新文档

## 🎉 迁移完成后的收益

1. **统一的数据接口** - 所有游戏相关数据通过统一 API 获取
2. **简化的状态管理** - 单一 Store 管理所有游戏状态
3. **更好的类型安全** - 统一的 TypeScript 类型定义
4. **改善的性能** - 智能缓存和优化的数据获取
5. **更容易的维护** - 清晰的架构和职责分离
6. **平滑的扩展** - 易于添加新功能和游戏类型

## 📞 支持

如果在迁移过程中遇到问题，请：
1. 查看测试页面的示例实现
2. 检查控制台错误信息
3. 参考兼容性 Hook 的实现
4. 查看现有的标准化系统（Rewards, VIP）作为参考
