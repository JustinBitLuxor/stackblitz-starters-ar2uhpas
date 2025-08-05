# VIP CLUB 前端架构文档

## 📁 目录结构

```
kingvip/
├── app/vip-club/           # VIP页面路由
│   ├── page.tsx           # 主页面
│   └── dashboard/         # VIP仪表板
├── components/
│   ├── ui/               # 通用UI组件
│   │   ├── button.tsx
│   │   ├── progress.tsx
│   │   ├── ErrorBoundary.tsx
│   │   └── LoadingSpinner.tsx
│   └── vip/              # VIP专用组件
│       ├── VipHeader.tsx
│       ├── VipProgress.tsx
│       ├── VipBenefits.tsx
│       ├── VipFaq.tsx
│       └── ...
├── data/vip/             # VIP数据层
│   ├── benefits.ts       # VIP等级和福利数据
│   └── faq.ts           # FAQ数据
├── types/                # TypeScript类型定义
│   ├── index.ts
│   └── vip.ts
├── hooks/                # 自定义Hooks
│   └── useVip.ts
└── lib/                  # 工具库
    └── utils.ts
```

## 🏗️ 架构设计原则

### 1. 组件化设计
- **UI组件** (`components/ui/`): 可复用的基础组件
- **业务组件** (`components/vip/`): VIP功能专用组件
- **页面组件** (`app/vip-club/`): 页面级组件

### 2. 数据层分离
- **静态数据** (`data/vip/`): 配置和静态内容
- **类型定义** (`types/`): TypeScript类型
- **状态管理** (`hooks/`): 业务逻辑和状态

### 3. 类型安全
- 所有组件都有完整的TypeScript类型定义
- 使用接口定义props和数据结构
- 统一的API响应类型

## 🎯 最佳实践

### 组件设计
```typescript
// ✅ 良好的组件设计
interface VipProgressProps {
  currentLevel: string;
  nextLevel: string;
  currentAmount: number;
  requiredAmount: number;
  className?: string; // 支持样式定制
}

const VipProgress: React.FC<VipProgressProps> = ({ ... }) => {
  // 输入验证
  if (currentAmount < 0 || requiredAmount <= 0) {
    return <ErrorState />;
  }
  
  return (
    <div className={cn("base-styles", className)}>
      {/* 组件内容 */}
    </div>
  );
};
```

### 错误处理
```typescript
// ✅ 使用错误边界
<ErrorBoundary fallback={<CustomErrorComponent />}>
  <VipComponent />
</ErrorBoundary>
```

### 加载状态
```typescript
// ✅ 加载状态管理
const { loading, error, data } = useVip();

if (loading) return <LoadingSpinner />;
if (error) return <ErrorMessage error={error} />;
```

### 数据管理
```typescript
// ✅ 数据层设计
export interface VipLevel {
  level: number;
  name: string;
  requiredAmount: number;
  // ... 其他属性
}

export const getVipLevel = (amount: number): VipLevel => {
  // 业务逻辑
};
```

## 🔧 开发指南

### 添加新组件
1. 在 `components/vip/` 创建组件文件
2. 在 `types/vip.ts` 定义组件props类型
3. 在 `data/vip/` 添加相关数据
4. 在页面中导入使用

### 添加新功能
1. 在 `hooks/` 创建业务逻辑hook
2. 在 `types/` 定义相关类型
3. 在 `components/vip/` 创建UI组件
4. 更新相关文档

### 测试策略
- 组件单元测试
- 集成测试
- E2E测试
- 类型检查

## 📊 性能优化

### 代码分割
- 使用动态导入
- 组件懒加载
- 路由级代码分割

### 状态管理
- 使用React hooks
- 避免不必要的重渲染
- 合理使用useMemo和useCallback

### 数据缓存
- 实现数据缓存策略
- 使用SWR或React Query
- 优化API调用

## 🚀 部署和监控

### 构建优化
- 代码压缩
- 资源优化
- CDN部署

### 监控
- 错误监控
- 性能监控
- 用户行为分析

## 📝 代码规范

### 命名规范
- 组件: PascalCase (VipProgress)
- 文件: PascalCase (VipProgress.tsx)
- 函数: camelCase (getVipLevel)
- 常量: UPPER_SNAKE_CASE (VIP_LEVELS)

### 代码风格
- 使用TypeScript
- 使用ESLint和Prettier
- 遵循React最佳实践
- 编写清晰的注释

### Git工作流
- 功能分支开发
- 代码审查
- 自动化测试
- 语义化版本控制 