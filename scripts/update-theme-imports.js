const fs = require('fs');
const path = require('path');

// 需要更新的文件列表
const filesToUpdate = [
  'app/achievements/page.tsx',
  'app/promotions/[id]/page.tsx',
  'app/promotions/page.tsx',
  'app/vip-club/page.tsx',
  'app/vip-club/dashboard/page.tsx',
  'components/common/LoginPromptModal.tsx',
  'components/promotions/PromoCard.tsx',
  'components/home/SearchBar.tsx',
  'components/auth/PasswordForm.tsx',
  'components/auth/OTPForm.tsx',
  'components/home/RecentBigWins.tsx',
  'components/home/GameCategories.tsx',
  'components/ui/LoadingSpinner.tsx',
  'components/layout/Footer.tsx',
  'components/home/HomePageClient.tsx',
  'components/vip/VipOverview.tsx',
  'components/games/GameCard.tsx',
  'components/vip/VipTierModal.tsx',
  'components/games/HorizontalGameSection.tsx',
  'components/vip/VipLoginModal.tsx',
  'components/games/TournamentSection.tsx',
  'components/games/MasonryGameSection.tsx',
  'components/vip/VipDashboard.tsx',
  'components/vip/VipLevelGrid.tsx',
  'components/vip/VipFaq.tsx',
  'components/vip/VipBenefits.tsx',
  'components/vip/VipJoinCta.tsx',
  'components/vip/VipTierOverview.tsx',
  'components/vip/VipIntro.tsx',
  'components/vip/VipTierCard.tsx'
];

function updateFile(filePath) {
  const fullPath = path.join(process.cwd(), filePath);
  
  if (!fs.existsSync(fullPath)) {
    console.log(`File not found: ${filePath}`);
    return;
  }

  let content = fs.readFileSync(fullPath, 'utf8');
  let updated = false;

  // 替换导入语句
  if (content.includes("import { useTheme } from '@/contexts/ThemeContext';")) {
    content = content.replace(
      "import { useTheme } from '@/contexts/ThemeContext';",
      "import { useTheme } from '@/theme/ThemeProvider';"
    );
    updated = true;
  }

  // 替换 useThemeStore 导入
  if (content.includes("import { useThemeStore } from '@/lib/themeStore';")) {
    content = content.replace(
      "import { useThemeStore } from '@/lib/themeStore';",
      ""
    );
    updated = true;
  }

  // 替换主题工具函数导入
  const themeUtilsImports = [
    "import { getThemeStyle, getThemeGradientStyle, getThemeBgStyle } from '@/utils/themeColors';",
    "import { getThemeTextColor, getThemeGradientStyle, getThemeBgStyle, getThemePrimaryColor } from '@/utils/themeColors';",
    "import { getThemeTextColor } from '@/utils/themeColors';",
    "import { getThemePrimaryColor } from '@/utils/themeColors';"
  ];

  themeUtilsImports.forEach(importStmt => {
    if (content.includes(importStmt)) {
      content = content.replace(importStmt, "");
      updated = true;
    }
  });

  // 替换 useTheme 的使用
  if (content.includes('const { currentTheme } = useTheme();')) {
    content = content.replace(
      'const { currentTheme } = useTheme();',
      'const { theme } = useTheme();'
    );
    updated = true;
  }

  if (content.includes('const { theme } = useThemeStore();')) {
    content = content.replace(
      'const { theme } = useThemeStore();',
      ''
    );
    updated = true;
  }

  // 替换函数调用
  content = content.replace(/getThemeGradientStyle\(theme\)/g, "{ background: 'var(--theme-gradient)' }");
  content = content.replace(/getThemeTextColor\(theme\)/g, "'var(--theme-primary)'");
  content = content.replace(/getThemePrimaryColor\(theme\)/g, "'var(--theme-primary)'");
  content = content.replace(/getThemeBgStyle\(theme, 'primary'\)/g, "{ backgroundColor: 'var(--theme-primary)' }");

  if (updated) {
    fs.writeFileSync(fullPath, content);
    console.log(`Updated: ${filePath}`);
  } else {
    console.log(`No changes needed: ${filePath}`);
  }
}

// 执行更新
console.log('Starting theme system migration...\n');

filesToUpdate.forEach(file => {
  updateFile(file);
});

console.log('\nMigration completed!'); 