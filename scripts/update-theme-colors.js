// scripts/update-theme-colors.js
// 这个脚本用于批量更新主题色

const fs = require('fs');
const path = require('path');

// 需要更新的文件列表
const filesToUpdate = [
  'app/auth/page.tsx',
  'app/casino/page.tsx',
  'app/game/[id]/page.tsx',
  'app/promotions/page.tsx',
  'app/rewards/page.tsx',
  'app/achievements/page.tsx',
  'components/games/HorizontalGameSection.tsx',
  'components/games/MasonryGameSection.tsx',
  'components/games/TournamentSection.tsx',
  'components/promotions/CheckInBoard.tsx',
  'components/promotions/PromoCard.tsx',
  'components/casino/GameFilters.tsx',
  'components/auth/PasswordForm.tsx',
  'components/auth/OTPForm.tsx',
];

console.log('需要更新的文件列表:');
filesToUpdate.forEach(file => {
  console.log(`- ${file}`);
});

console.log('\n请手动更新这些文件中的主题色使用。');
console.log('主要需要更新的模式:');
console.log('- style={getThemeStyle(currentTheme)} -> 使用 getThemeStyle(currentTheme)');
console.log('- style={getThemeBgStyle(currentTheme, 'primary')} -> 使用 getThemeBgStyle(currentTheme, \'primary\')');
console.log('- style={getThemeGradientStyle(currentTheme)} -> 使用 getThemeGradientStyle(currentTheme)');
console.log('- style={getThemeBgStyle(currentTheme, 'bg')} -> 使用 getThemeBgStyle(currentTheme, \'bg\')'); 