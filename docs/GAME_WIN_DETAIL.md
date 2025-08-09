# 游戏盈利详情模态框组件

## 概述

`GameWinDetailModal` 是一个专门用于展示游戏盈利详细信息的模态框组件，当用户点击 Latest Win / Big Win / High Multiplier 区块中的任意一条记录时，会弹出此模态框展示详细信息。

## 功能特性

### 🎯 核心功能
- **游戏信息展示**: 游戏封面、名称、提供商、分类
- **玩家信息**: 头像、昵称、VIP等级、连胜记录
- **盈利数据**: 派彩金额、倍数、下注金额、游戏类型
- **时间信息**: 相对时间显示（几分钟前、几小时前等）
- **游戏统计**: RTP、波动性等游戏参数

### 🎨 视觉设计
- **移动端优先**: 响应式设计，完美适配移动设备
- **深色模式支持**: 自动适配明暗主题
- **动画效果**: 平滑的进入/退出动画
- **渐变背景**: 美观的渐变色彩搭配
- **卡片式布局**: 现代化的卡片设计风格

### 🔧 交互功能
- **点击关闭**: 点击背景或关闭按钮关闭模态框
- **立即游戏**: 跳转到对应游戏页面
- **重播功能**: 查看游戏结果重播（预留接口）
- **分享功能**: 复制链接或分享到社交平台
- **键盘支持**: ESC键关闭模态框

## 组件结构

### 接口定义

```typescript
interface GameWinDetailData {
  id: string;
  gameId: string;
  gameName: string;
  gameCover: string;
  providerName: string;
  providerLogo?: string;
  player: string;
  playerAvatar: string;
  profit: number;
  multiplier?: number;
  vipLevel?: number;
  timestamp: string;
  type: 'latest' | 'bigwin' | 'multiplier';
  category: string;
  betAmount?: number;
  winStreak?: number;
  rank?: number;
  isHighlighted?: boolean;
  isNew?: boolean;
  gameResult?: string;
  gameTheme?: string;
  rtp?: string;
  volatility?: string;
}
```

### 组件属性

```typescript
interface GameWinDetailModalProps {
  isOpen: boolean;           // 控制模态框显示/隐藏
  onClose: () => void;       // 关闭回调函数
  data: GameWinDetailData | null; // 游戏盈利数据
}
```

## 使用方法

### 1. 基本使用

```tsx
import GameWinDetailModal from '@/components/games/GameWinDetailModal';

function GameDataDashboard() {
  const [showDetailModal, setShowDetailModal] = useState(false);
  const [selectedWinData, setSelectedWinData] = useState<GameWinDetailData | null>(null);

  const handleItemClick = (item: GameWinData) => {
    setSelectedWinData(item);
    setShowDetailModal(true);
  };

  const handleCloseDetailModal = () => {
    setShowDetailModal(false);
    setSelectedWinData(null);
  };

  return (
    <div>
      {/* 游戏数据列表 */}
      {gameData.map(item => (
        <div key={item.id} onClick={() => handleItemClick(item)}>
          {/* 游戏数据项内容 */}
        </div>
      ))}

      {/* 详情模态框 */}
      <GameWinDetailModal
        isOpen={showDetailModal}
        onClose={handleCloseDetailModal}
        data={selectedWinData}
      />
    </div>
  );
}
```

### 2. 数据格式示例

```typescript
const sampleData: GameWinDetailData = {
  id: "win-001",
  gameId: "gates-of-olympus",
  gameName: "Gates of Olympus",
  gameCover: "/games/Pragmatic_Play/Gates_of_Olympus.jpg",
  providerName: "Pragmatic Play",
  player: "@a***12",
  playerAvatar: "/images/vip/persona/8fcfd0d02a3d367898f49563faa1e532.avif",
  profit: 2500000,
  multiplier: 500,
  vipLevel: 8,
  timestamp: "2024-01-15T10:30:00Z",
  type: "bigwin",
  category: "slots",
  betAmount: 5000,
  winStreak: 3,
  rank: 1,
  isHighlighted: true,
  isNew: true,
  rtp: "96.5%",
  volatility: "High"
};
```

## 样式定制

### 动画类名

组件使用了以下自定义动画类：

- `.animate-slide-in-bottom`: 从底部滑入
- `.animate-fade-in-scale`: 缩放淡入
- `.animate-pulse-slow`: 慢速脉冲
- `.animate-shimmer`: 闪烁效果
- `.animate-glow`: 发光效果

### 主题适配

组件自动适配明暗主题：

```css
/* 深色模式下的样式调整 */
@media (prefers-color-scheme: dark) {
  .animate-shimmer {
    background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.1), transparent);
  }
}
```

## 移动端优化

### 响应式设计
- 最大宽度限制：`max-w-md`
- 移动端边距：`p-4`
- 触摸友好的按钮尺寸
- 优化的字体大小和间距

### 性能优化
- 懒加载图片
- 防抖处理
- 内存泄漏防护
- 平滑动画

## 扩展功能

### 1. 重播功能
```typescript
const handleReplay = () => {
  // 实现游戏结果重播逻辑
  console.log('Replay game result');
};
```

### 2. 分享功能
```typescript
const handleShare = () => {
  // 实现分享逻辑
  if (navigator.share) {
    navigator.share({
      title: data.gameName,
      text: `在${data.gameName}中赢得了${formatAmount(data.profit)}！`,
      url: window.location.href
    });
  }
};
```

### 3. 游戏跳转
```typescript
const handlePlayGame = () => {
  if (data) {
    window.open(`/game/${data.gameId}`, '_blank');
  }
};
```

## 注意事项

1. **数据完整性**: 确保传入的数据包含必要的字段
2. **图片加载**: 提供图片加载失败的后备方案
3. **性能考虑**: 避免在模态框中加载过多数据
4. **无障碍访问**: 确保键盘导航和屏幕阅读器支持
5. **移动端体验**: 测试不同屏幕尺寸下的显示效果

## 更新日志

### v1.0.0
- 初始版本发布
- 基础模态框功能
- 移动端响应式设计
- 深色模式支持
- 动画效果实现 