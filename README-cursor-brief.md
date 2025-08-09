# Dark "Liquid Glass" 全库改造任务包（交给 Cursor）

**目标**：把整个项目迁移到深色液态玻璃风格，统一色板、卡片、按钮、进度条与吸顶玻璃头，视觉对齐附件参考图。

## 一次性总指令（复制给 Cursor，并附上参考图）
Goal: Migrate the whole project to a unified Dark “Liquid Glass” design (same as the attached reference). Do it repo-wide, not just Rewards.

Phases:
1) Create a design-tokens layer + helpers (CSS variables + Tailwind utilities).
2) Replace hard-coded light colors with tokens.
3) Convert common wrappers to glass cards, glowing CTA, thick gradient progress.
4) Ensure sticky glass headers, safe-area paddings, and consistent typography (Poppins 600/700/800).
5) Add a codemod script and run it on /app, /components.

Rules (strict):
- Base bg: #0B0D12 with two radial gradients (left-top blue-gray, right-top purple).
- Glass surface: rgba(255,255,255,.06) + backdrop-filter: blur(12px) + 1px border (white/6%).
- Card radius 16–20; deep shadow 0 18px 42px -16px rgba(0,0,0,.65).
- Primary pill gradient: #7B4DFF → #F04495 (with glow).
- CTA gradient: #FFB300 → #FF8A00 (with glow).
- Do NOT invent new colors. Use tokens only.

Deliverables:
- Modify tailwind + globals as below.
- Add scripts/theme-migrate.cjs and run it.
- Update shared wrappers (headers, nav, cards, buttons, progress) to use helpers.
- Report changed files list.

## 需要 Cursor 创建/覆盖的关键文件
- `app/globals.css`：主题变量 + helpers（glass/card/btn-cta/pill/progress）
- `postcss.config.js`：Tailwind v4 插件
- `tsconfig.json`：路径别名 `@/*`
- `scripts/theme-migrate.cjs`：自动迁移脚本（批量替换白色系样式）

## 视觉 Tokens（globals.css 中已提供）
```css
:root{
  --bg:#0B0D12; --card:#101421; --card-dark:#121725;
  --glass:rgba(255,255,255,.06); --border:rgba(255,255,255,.06);
  --pill-from:#7B4DFF; --pill-to:#F04495;
  --cta-from:#FFB300; --cta-to:#FF8A00;
  --text-hi:#FFFFFF; --text-mid:#E6E9EF; --text-low:#9CA3AF;
  --shadow-card:0 14px 36px -12px rgba(0,0,0,.32);
  --shadow-card-dark:0 18px 42px -16px rgba(0,0,0,.65);
  --glow-pill:0 0 18px #9D6BFF; --glow-cta:0 0 14px rgba(255,190,90,.65);
}
```

## 组件与样式规则（让 Cursor 全局替换）
- 所有页面头部改为 **sticky glass**，滚动保留模糊。
- 纯白容器统一改为 **.card**（大圆角 16–20 + 深阴影）。
- 所有主 CTA（加入、领取、提现）改为 **.btn-cta**（橙金渐变+光晕）。
- 选中标签/胶囊改为 **.pill**（紫→粉渐变+光晕）。
- 进度条统一为 **10px 粗**，使用 `.progress-track` + `.progress-fill`。
- 字体统一 **Poppins 600/700/800**，白/淡金色层级文本。
- 移除硬编码颜色（#fff/#000/#e5e7eb 等），全部走 tokens 或 tailwind。

## 自检清单
[ ] Base dark + radial gradients 生效  
[ ] 全站容器替换为 .card/.glass 风格  
[ ] CTA/Claim 按钮为橙金渐变并带 glow  
[ ] Tabs 选中为紫→粉渐变胶囊  
[ ] 进度条 10px 粗且发光  
[ ] 顶部吸顶玻璃滚动稳定  
[ ] 字体 Poppins 600/700/800  
[ ] 无硬编码浅色；均使用 tokens 或 tailwind 变体  

