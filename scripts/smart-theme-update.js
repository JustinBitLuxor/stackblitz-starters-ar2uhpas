const fs = require('fs');
const path = require('path');

// 主题色替换规则 - 只替换在 className 中的颜色
const themeReplacements = [
  // 文本颜色
  { from: 'text-purple-600', to: 'style={getThemeStyle(currentTheme)}' },
  { from: 'text-purple-500', to: 'style={getThemeStyle(currentTheme)}' },
  { from: 'text-purple-700', to: 'style={getThemeStyle(currentTheme)}' },
  
  // 背景颜色
  { from: 'bg-purple-500', to: 'style={getThemeBgStyle(currentTheme, \'primary\')}' },
  { from: 'bg-purple-600', to: 'style={getThemeBgStyle(currentTheme, \'primary\')}' },
  { from: 'bg-purple-700', to: 'style={getThemeBgStyle(currentTheme, \'primary\')}' },
  { from: 'bg-purple-50', to: 'style={getThemeBgStyle(currentTheme, \'bg\')}' },
  { from: 'bg-purple-100', to: 'style={getThemeBgStyle(currentTheme, \'bg\')}' },
  { from: 'bg-purple-200', to: 'style={getThemeBgStyle(currentTheme, \'bg\')}' },
  
  // 边框颜色
  { from: 'border-purple-200', to: 'style={getThemeBgStyle(currentTheme, \'bg\')}' },
  { from: 'border-purple-300', to: 'style={getThemeBgStyle(currentTheme, \'bg\')}' },
  { from: 'border-purple-400', to: 'style={getThemeBgStyle(currentTheme, \'bg\')}' },
  { from: 'border-purple-500', to: 'style={getThemeBgStyle(currentTheme, \'primary\')}' },
  { from: 'border-purple-600', to: 'style={getThemeBgStyle(currentTheme, \'primary\')}' },
  
  // 渐变
  { from: 'from-purple-400 to-purple-600', to: 'style={getThemeGradientStyle(currentTheme)}' },
  { from: 'from-purple-500 to-purple-600', to: 'style={getThemeGradientStyle(currentTheme)}' },
  { from: 'from-purple-600 to-purple-700', to: 'style={getThemeGradientStyle(currentTheme)}' },
  { from: 'from-purple-600 to-purple-800', to: 'style={getThemeGradientStyle(currentTheme)}' },
  { from: 'from-purple-500 to-pink-500', to: 'style={getThemeGradientStyle(currentTheme)}' },
  { from: 'from-purple-600 via-pink-500 to-orange-500', to: 'style={getThemeGradientStyle(currentTheme)}' },
  { from: 'from-purple-100 to-purple-200', to: 'style={getThemeBgStyle(currentTheme, \'bg\')}' },
  { from: 'from-purple-50 to-purple-100', to: 'style={getThemeBgStyle(currentTheme, \'bg\')}' },
  { from: 'from-purple-400/30 to-purple-600/30', to: 'style={{ ...getThemeBgStyle(currentTheme, \'bg\'), opacity: 0.3 }}' },
  { from: 'from-purple-200/50', to: 'style={{ ...getThemeBgStyle(currentTheme, \'bg\'), opacity: 0.5 }}' },
  { from: 'to-purple-300/50', to: 'style={{ ...getThemeBgStyle(currentTheme, \'bg\'), opacity: 0.5 }}' },
  
  // hover 状态
  { from: 'hover:text-purple-700', to: '' },
  { from: 'hover:bg-purple-50', to: 'hover:bg-gray-50' },
  { from: 'hover:bg-purple-100', to: 'hover:bg-gray-100' },
  { from: 'hover:from-purple-600', to: '' },
  { from: 'hover:to-purple-700', to: '' },
  { from: 'hover:border-purple-500', to: '' },
  { from: 'hover:bg-purple-600', to: 'hover:bg-gray-600' },
  
  // focus 状态
  { from: 'focus:border-purple-500', to: '' },
  { from: 'focus:ring-purple-500', to: '' },
  
  // 其他
  { from: 'accent-purple-500', to: '' },
  { from: 'border-t-purple-600', to: '' },
  { from: 'border-t-transparent', to: '' },
];

// 需要添加的导入语句
const importsToAdd = [
  "import { useTheme } from '@/contexts/ThemeContext';",
  "import { getThemeStyle, getThemeGradientStyle, getThemeBgStyle } from '@/utils/themeColors';"
];

// 需要添加的 hook 调用
const hookToAdd = "const { currentTheme } = useTheme();";

// 需要更新的文件列表
const filesToUpdate = [
  // 页面文件
  'app/auth/page.tsx',
  'app/casino/page.tsx', 
  'app/game/[id]/page.tsx',
  'app/promotions/page.tsx',
  'app/rewards/page.tsx',
  'app/achievements/page.tsx',
  'app/vip-club/page.tsx',
  'app/vip-club/dashboard/page.tsx',
  'app/promotions/[id]/page.tsx',
  'app/test/page.tsx',
  
  // 组件文件
  'components/games/TournamentSection.tsx',
  'components/games/HorizontalGameSection.tsx',
  'components/games/MasonryGameSection.tsx',
  'components/games/GameCard.tsx',
  'components/promotions/CheckInBoard.tsx',
  'components/promotions/PromoCard.tsx',
  'components/casino/GameFilters.tsx',
  'components/auth/PasswordForm.tsx',
  'components/auth/OTPForm.tsx',
  'components/home/HomePageClient.tsx',
  'components/home/SearchBar.tsx',
  'components/home/TopBanner.tsx',
  'components/common/LoginPromptModal.tsx',
  'components/common/ThemeSwitcher.tsx',
  'components/vip/VipLevelCarousel.tsx',
  'components/account/Sidebar.tsx',
  
  // UI 组件
  'components/ui/button.tsx',
  'components/ui/progress.tsx',
  'components/ui/LoadingSpinner.tsx',
];

function updateFile(filePath) {
  try {
    const fullPath = path.join(process.cwd(), filePath);
    if (!fs.existsSync(fullPath)) {
      console.log(`❌ 文件不存在: ${filePath}`);
      return;
    }

    let content = fs.readFileSync(fullPath, 'utf8');
    let hasChanges = false;

    // 检查是否已经有主题相关的导入
    const hasThemeImports = content.includes('useTheme') || content.includes('getThemeStyle');
    
    if (!hasThemeImports) {
      // 添加导入语句
      const importIndex = content.lastIndexOf('import');
      if (importIndex !== -1) {
        const lastImportEnd = content.indexOf('\n', importIndex) + 1;
        content = content.slice(0, lastImportEnd) + importsToAdd.join('\n') + '\n' + content.slice(lastImportEnd);
        hasChanges = true;
      }

      // 安全地添加 hook 调用 - 只在函数体内部添加
      const functionMatches = content.match(/export\s+default\s+function\s+\w+\s*\([^)]*\)\s*\{/g);
      if (functionMatches) {
        functionMatches.forEach(match => {
          const matchIndex = content.indexOf(match);
          const braceIndex = content.indexOf('{', matchIndex) + 1;
          const nextLineIndex = content.indexOf('\n', braceIndex) + 1;
          
          // 检查是否已经有 hook 调用
          const functionContent = content.slice(braceIndex);
          const hasHook = functionContent.includes('useTheme()') || functionContent.includes('currentTheme');
          
          if (!hasHook) {
            content = content.slice(0, nextLineIndex) + '  ' + hookToAdd + '\n' + content.slice(nextLineIndex);
            hasChanges = true;
          }
        });
      }
    }

    // 智能替换：只在 className 中替换，避免在字符串内部替换
    themeReplacements.forEach(replacement => {
      // 使用正则表达式确保只在 className 中替换
      const classNameRegex = /className\s*=\s*["'`][^"'`]*/g;
      let match;
      let newContent = content;
      
      while ((match = classNameRegex.exec(content)) !== null) {
        const classNameStart = match.index;
        const classNameEnd = content.indexOf('"', classNameStart + match[0].length);
        if (classNameEnd === -1) continue;
        
        const classNameContent = content.slice(classNameStart, classNameEnd + 1);
        const regex = new RegExp(replacement.from, 'g');
        
        if (regex.test(classNameContent)) {
          const newClassNameContent = classNameContent.replace(regex, replacement.to);
          newContent = newContent.slice(0, classNameStart) + newClassNameContent + newContent.slice(classNameEnd + 1);
          hasChanges = true;
        }
      }
      
      content = newContent;
    });

    if (hasChanges) {
      fs.writeFileSync(fullPath, content);
      console.log(`✅ 已更新: ${filePath}`);
    } else {
      console.log(`⏭️  无需更新: ${filePath}`);
    }
  } catch (error) {
    console.log(`❌ 更新失败 ${filePath}:`, error.message);
  }
}

console.log('🚀 开始智能批量更新主题色...\n');

filesToUpdate.forEach(file => {
  updateFile(file);
});

console.log('\n✨ 批量更新完成！');
console.log('\n📝 注意事项:');
console.log('1. 请检查更新后的文件，确保语法正确');
console.log('2. 可能需要手动调整一些复杂的样式组合');
console.log('3. 建议运行测试确保功能正常'); 