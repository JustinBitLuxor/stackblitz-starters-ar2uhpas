# 演示环境登录指南

## 🔐 登录说明

在演示环境中，登录系统已经简化以便于测试和演示。

### 登录方式

#### 方法 1: 任意用户名登录
- **用户名**: 输入任意用户名（至少3个字符）
- **密码**: 系统自动处理，无需输入
- **示例**: 
  - 用户名: `testuser`
  - 用户名: `demo123`  
  - 用户名: `player1`

#### 方法 2: 默认演示账户
- **用户名**: `demo`
- **密码**: 系统自动使用 `demo`

### 登录流程

1. **访问登录页面**
   ```
   http://localhost:3001/en/auth?mode=otp
   ```

2. **输入用户名**
   - 在注册表单中输入任意用户名
   - 点击"继续"按钮

3. **验证码页面**
   - 输入任意验证码（演示环境会自动处理）
   - 点击"验证并登录"

4. **自动跳转**
   - 登录成功后会自动跳转到之前访问的页面
   - 如果没有之前页面，会跳转到首页

### 技术实现

#### VIP Mock API
```typescript
// lib/vipMock.ts
export async function apiLoginVip(username: string, password: string) {
  // 接受任何合理的用户名和 "demo" 密码
  if (password === 'demo' && username && username.length >= 3) {
    return {
      ...mockVipUser,
      id: `vip_${username.toLowerCase()}`,
      username: username,
    };
  }
  throw new Error('Invalid username or password');
}
```

#### 认证页面逻辑
```typescript
// app/[locale]/auth/page.tsx
const handleLogin = async (username: string) => {
  const loginUsername = username && username.trim() ? username.trim() : 'demo';
  await login(loginUsername, "demo"); // 固定使用 "demo" 密码
  // 登录成功后处理重定向...
};
```

### 错误处理

如果遇到登录错误：

1. **检查用户名长度**: 确保至少3个字符
2. **查看控制台**: 检查详细的错误信息
3. **刷新页面**: 有时需要清除缓存状态

### 演示功能

登录后可以体验：

- ✅ **VIP 系统**: 查看 VIP 等级和奖励
- ✅ **游戏系统**: 访问游戏列表和详情
- ✅ **收藏功能**: 收藏/取消收藏游戏
- ✅ **个人中心**: 查看用户信息
- ✅ **钱包功能**: 查看余额和交易
- ✅ **排行榜**: 查看游戏排行榜

### 快速测试链接

- **首页**: http://localhost:3001/en
- **登录页**: http://localhost:3001/en/auth?mode=otp
- **VIP测试**: http://localhost:3001/en/vip-test
- **游戏测试**: http://localhost:3001/en/game-test
- **游戏演示**: http://localhost:3001/en/game-demo
- **VIP俱乐部**: http://localhost:3001/en/vip-club

### 注意事项

⚠️ **这是演示环境**
- 所有数据都是模拟的
- 登录状态存储在浏览器中
- 刷新页面可能需要重新登录
- 不适用于生产环境

🔧 **开发调试**
- 所有登录过程都有详细的控制台日志
- 使用 `🔐` 前缀标识认证相关日志
- 可以通过浏览器开发者工具查看详细信息
