# 🎯 项目架构规范化计划

## 📊 当前状态分析

### ✅ 已规范化系统
**Rewards 系统**（作为标准模式）：
- 完整 TypeScript 类型定义 (`types/rewards.ts`)
- Zustand Store + 持久化 (`stores/rewardsStore.ts`)
- 独立 Mock API 层 (`lib/rewardsMock.ts`)
- 清晰组件分层 (`components/rewards/`)
- 易于 Mock → 真实 API 迁移

### ⚠️ 需要规范化的系统

#### 1. VIP 系统 (优先级: 高)
**当前问题：**
- 使用 Context API 而非 Store（性能问题）
- Mock 数据内嵌在 Context 中（难以维护）
- API 调用逻辑分散（难以替换真实 API）

**规范化计划：**
```
contexts/VipContext.tsx → stores/vipStore.ts
内嵌 Mock 数据 → lib/vipMock.ts
分散 API 调用 → 统一 API 接口
```

#### 2. Game 系统 (优先级: 高)
**当前问题：**
- 缺乏统一状态管理
- 数据分散在多个 utils 文件
- 缺乏 Mock API 层

**规范化计划：**
```
创建: stores/gameStore.ts
创建: lib/gameMock.ts
整合: utils/gameData.ts → 标准化数据层
统一: types/game.ts 接口定义
```

#### 3. Auth 系统 (优先级: 中)
**当前问题：**
- 过于简化的 Mock (`lib/mockAuth.ts`)
- 缺乏完整状态管理
- 缺乏详细类型定义

**规范化计划：**
```
创建: stores/authStore.ts
扩展: lib/authMock.ts
完善: types/auth.ts
```

## 🏗️ 标准架构模式

### 每个业务模块应包含：

```
/types/{module}.ts          # TypeScript 接口定义
/stores/{module}Store.ts    # Zustand Store + 持久化
/lib/{module}Mock.ts        # Mock API 层
/components/{module}/       # 组件目录
```

### 标准 Store 结构：
```typescript
interface ModuleState {
  // 数据状态
  data: ModuleData[];
  loading: boolean;
  error: string | null;
  
  // 操作方法
  fetch: () => Promise<void>;
  update: (id: string, data: Partial<ModuleData>) => Promise<void>;
  create: (data: CreateModuleData) => Promise<void>;
  delete: (id: string) => Promise<void>;
}
```

### 标准 Mock API 结构：
```typescript
// 模拟网络延迟
const sleep = (ms: number) => new Promise(res => setTimeout(res, ms));

// 模拟随机失败
const randomFail = (probability = 0.05) => Math.random() < probability;

// API 方法
export async function apiFetchModule(): Promise<ModuleData[]> {
  await sleep(300 + Math.random() * 400);
  if (randomFail()) throw new Error('Network error');
  return mockData;
}
```

## 🚀 实施步骤

### Phase 1: VIP 系统规范化
1. 创建 `stores/vipStore.ts`
2. 创建 `lib/vipMock.ts`
3. 迁移 Context 逻辑到 Store
4. 更新所有 VIP 相关组件

### Phase 2: Game 系统规范化
1. 创建 `stores/gameStore.ts`
2. 创建 `lib/gameMock.ts`
3. 整合分散的游戏数据
4. 标准化游戏相关组件

### Phase 3: Auth 系统规范化
1. 创建 `stores/authStore.ts`
2. 扩展 `lib/authMock.ts`
3. 完善 `types/auth.ts`
4. 统一认证流程

### Phase 4: API 迁移准备
1. 创建 API 配置文件
2. 创建 API 客户端抽象层
3. 制定 Mock → 真实 API 切换策略
4. 编写迁移文档

## 🎯 预期收益

### 开发效率提升
- 统一的开发模式
- 更好的代码复用
- 减少重复工作

### 维护性提升
- 清晰的架构分层
- 易于定位和修复问题
- 更好的测试覆盖

### 扩展性提升
- 易于添加新功能
- 标准化的状态管理
- 简化的 API 集成

### API 迁移便利性
- Mock API 与真实 API 结构一致
- 只需替换 API 调用层
- 最小化业务逻辑变更

## ⚡ 快速 Mock → 真实 API 迁移

规范化后，迁移只需：
```typescript
// 替换前 (Mock)
import { apiFetchVip } from '@/lib/vipMock';

// 替换后 (真实 API)
import { apiFetchVip } from '@/lib/vipApi';

// 业务逻辑完全不变！
```

这样的架构确保了：
1. **开发阶段**：完整的 Mock 数据支持
2. **测试阶段**：可控的数据状态
3. **生产阶段**：无缝切换到真实 API
