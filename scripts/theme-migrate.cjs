#!/usr/bin/env node
// 扫描 app/src/components/pages，替换常见“白色系”Tailwind 类为深色液态玻璃风格。
const fs = require('fs'); const path = require('path');
const roots = ['app','src/app','components','pages'];
const exts = new Set(['.tsx','.jsx','.ts','.js','.css','.scss','.mdx']);

const REPLACES = [
  // 背景/容器
  [/bg-white(|-)/g, 'bg-white/5'],           // 基础弱化，人工再改成 .card/.glass
  [/bg-gray-50/g, 'bg-white/5'],
  [/bg-gray-100/g, 'bg-white/10'],
  [/bg-slate-100/g, 'bg-white/10'],
  [/border-gray-200/g, 'border-white/10'],
  // 文字
  [/text-gray-900/g, 'text-white'],
  [/text-gray-800/g, 'text-white'],
  [/text-gray-700/g, 'text-zinc-200'],
  [/text-gray-500/g, 'text-zinc-400'],
  // 按钮（先替换为通用，再人工改成 .btn-cta）
  [/bg-(?:amber|yellow|orange)-500/g, 'bg-gradient-to-r from-[#FFB300] to-[#FF8A00] text-white'],
  // 进度条加粗
  [/h-1(?:\.5)?\b/g, 'h-2.5'],
  // 常见阴影加深
  [/shadow(?:-md|-lg)?\b/g, 'shadow-[0_18px_42px_-16px_rgba(0,0,0,.65)]'],
];

function walk(dir){
  if(!fs.existsSync(dir)) return;
  for(const name of fs.readdirSync(dir)){
    const p = path.join(dir, name);
    const st = fs.statSync(p);
    if(st.isDirectory()) walk(p);
    else if(exts.has(path.extname(p))){
      let s = fs.readFileSync(p, 'utf8'); const orig = s;
      REPLACES.forEach(([re, to]) => s = s.replace(re, to));
      if(s !== orig){ fs.writeFileSync(p, s); console.log('✓ patched', p); }
    }
  }
}
roots.forEach(walk);
console.log('Done. 请人工把主要容器升级为 <div class="card"> 或 <div class="glass">，主CTA替换为 .btn-cta，选中胶囊用 .pill。');

