// 自动生成的批量更新脚本
const fs = require('fs');
const path = require('path');

// 主题色替换规则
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
  'app/achievements/page.tsx',
  'app/auth/page.tsx',
  'app/browse-menu/page.tsx',
  'app/casino/page.tsx',
  'app/game/[id]/page.tsx',
  'app/promotions/[id]/page.tsx',
  'app/promotions/page.tsx',
  'app/rewards/page.tsx',
  'app/test/page.tsx',
  'app/vip-club/dashboard/page.tsx',
  'app/vip-club/page.tsx',
  'components/auth/OTPForm.tsx',
  'components/auth/PasswordForm.tsx',
  'components/casino/GameFilters.tsx',
  'components/common/BackToTop.tsx',
  'components/common/LoginPromptModal.tsx',
  'components/common/ThemeSwitcher.tsx',
  'components/games/GameCard.tsx',
  'components/games/TournamentSection.tsx',
  'components/home/GameCategories.tsx',
  'components/home/HomePageClient.tsx',
  'components/home/RecentBigWins.tsx',
  'components/home/SearchBar.tsx',
  'components/home/TopBanner.tsx',
  'components/layout/BottomNav.tsx',
  'components/layout/Footer.tsx',
  'components/promotions/CheckInBoard.tsx',
  'components/promotions/PromoCard.tsx',
  'components/ui/button.tsx',
  'components/vip/VipBenefits.tsx',
  'components/vip/VipDashboard.tsx',
  'components/vip/VipFaq.tsx',
  'components/vip/VipHero.tsx',
  'components/vip/VipIntro.tsx',
  'components/vip/VipJoinCta.tsx',
  'components/vip/VipLevelCarousel.tsx',
  'components/vip/VipLevelGrid.tsx',
  'components/vip/VipLoginModal.tsx',
  'components/vip/VipOverview.tsx',
  'components/vip/VipPerksSummary.tsx',
  'components/vip/VipProgress.tsx',
  'components/vip/VipTierCard.tsx',
  'components/vip/VipTierModal.tsx',
  'components/vip/VipTierOverview.tsx',
  'components/vip/VipTiersSection.tsx',
  'components/xx/LiveCasinoGrid.tsx',
  'components/xx/PopularGamesGrid.tsx',
  'components/xx/SlotsGamesGrid.tsx',
  'components/xx/TournamentGrid.tsx',
  'constants/theme.ts',
  'data/vip/benefits.ts',
  'scripts/auto-detect-theme-files.js',
  'scripts/batch-update-theme.js',
  'scripts/update-theme-colors.js',
  'utils/themeUtils.ts',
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

      // 添加 hook 调用
      const componentMatch = content.match(/(const\s+\w+\s*[:=]\s*React\.forwardRef|function\s+\w+\s*\(|const\s+\w+\s*[:=]\s*\([^)]*\)\s*=>\s*{)/);
      if (componentMatch) {
        const hookIndex = content.indexOf('{', componentMatch.index) + 1;
        const nextLineIndex = content.indexOf('\n', hookIndex) + 1;
        content = content.slice(0, nextLineIndex) + '  ' + hookToAdd + '\n' + content.slice(nextLineIndex);
        hasChanges = true;
      }
    }

    // 应用主题色替换规则
    themeReplacements.forEach(replacement => {
      const regex = new RegExp(replacement.from, 'g');
      if (regex.test(content)) {
        content = content.replace(regex, replacement.to);
        hasChanges = true;
      }
    });

    if (hasChanges) {
      fs.writeFileSync(fullPath, content);
      console.log(`✅ 已更新: ${filePath}`);
    } else {
      console.log(`⏭️  无需更新: ${filePath}`);
    }
  } catch (error) {
    console.log(`❌ 更新失败 ${filePath}: ${error.message}`);
  }
}

console.log('🚀 开始批量更新主题色...\n');

filesToUpdate.forEach(file => {
  updateFile(file);
});

console.log('\n✨ 批量更新完成！');
console.log('\n📝 注意事项:');
console.log('1. 请检查更新后的文件，确保语法正确');
console.log('2. 可能需要手动调整一些复杂的样式组合');
console.log('3. 建议运行测试确保功能正常');
