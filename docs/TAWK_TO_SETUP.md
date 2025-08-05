# Tawk.to 客服聊天配置指南

## 1. 注册Tawk.to账户

1. 访问 https://www.tawk.to/
2. 注册免费账户
3. 创建新的聊天小部件

## 2. 获取配置参数

1. 登录Tawk.to Dashboard
2. 选择你的聊天小部件
3. 进入 "Administration" → "Chat Widget" → "Code"
4. 找到以下代码中的ID和Key：
   ```javascript
   s1.src='https://embed.tawk.to/YOUR_TAWK_TO_ID/YOUR_TAWK_TO_KEY';
   ```

## 3. 本地开发配置

### 方法1：环境变量（推荐）

在项目根目录创建 `.env.local` 文件：
```env
NEXT_PUBLIC_TAWK_TO_ID=your_actual_tawk_to_id
NEXT_PUBLIC_TAWK_TO_KEY=your_actual_tawk_to_key
```

### 方法2：直接配置

在 `app/layout.tsx` 中直接配置：
```tsx
<TawkToChat 
  tawkToId="your_actual_tawk_to_id" 
  tawkToKey="your_actual_tawk_to_key"
  enabled={true} // 本地开发时设为true
/>
```

## 4. 本地开发模式

- 默认情况下，本地开发时Tawk.to被禁用
- 要启用本地测试，设置 `enabled={true}`
- 确保已配置正确的ID和Key

## 5. 生产环境

- 生产环境会自动启用Tawk.to
- 确保环境变量已正确配置
- 客服图标点击后会打开Tawk.to聊天窗口

## 6. 测试

1. 配置完成后重启开发服务器
2. 点击顶部导航的客服图标
3. 应该会打开Tawk.to聊天窗口
4. 在Tawk.to Dashboard中可以看到访客消息

## 注意事项

- Tawk.to提供免费计划，适合大多数网站
- 确保遵守隐私政策和数据保护法规
- 可以自定义聊天窗口的外观和行为 