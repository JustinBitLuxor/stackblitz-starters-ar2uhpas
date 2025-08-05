const fs = require('fs');
const path = require('path');

// 需要迁移的文件列表
const filesToMigrate = [
  'app/achievements/page.tsx',
  'app/promotions/page.tsx',
  'app/vip-club/page.tsx',
  'app/promotions/[id]/page.tsx',
  'components/games/GameCard.tsx',
  'components/games/HorizontalGameSection.tsx',
  'components/home/HomePageClient.tsx',
  'components/promotions/PromoCard.tsx',
  'components/common/LoginPromptModal.tsx',
  'components/vip/VipTierModal.tsx',
  'components/home/RecentBigWins.tsx',
  'components/layout/Footer.tsx',
  'components/vip/VipLoginModal.tsx',
  'components/home/GameCategories.tsx',
  'components/home/SearchBar.tsx',
  'components/auth/PasswordForm.tsx',
  'components/games/MasonryGameSection.tsx',
  'components/auth/OTPForm.tsx',
  'components/games/TournamentSection.tsx',
  'components/ui/LoadingSpinner.tsx',
  'components/vip/VipLevelGrid.tsx',
  'components/vip/VipHero.tsx',
  'components/vip/VipFaq.tsx',
  'components/vip/VipBenefits.tsx',
  'app/vip-club/dashboard/page.tsx',
  'components/vip/VipJoinCta.tsx',
  'components/vip/VipTierOverview.tsx',
  'components/vip/VipIntro.tsx',
  'components/vip/VipTierCard.tsx',
];

function migrateFile(filePath) {
  try {
    const fullPath = path.join(process.cwd(), filePath);
    if (!fs.existsSync(fullPath)) {
      console.log(`File not found: ${filePath}`);
      return;
    }

    let content = fs.readFileSync(fullPath, 'utf8');
    
    // 替换导入 useTheme
    content = content.replace(
      /import \{ useTheme \} from '\/\*\/contexts\/ThemeContext';/g,
      "import { useThemeStore } from '@/lib/themeStore';"
    );
    
    // 替换导入主题色工具函数
    content = content.replace(
      /import \{ getThemeStyle, getThemeGradientStyle, getThemeBgStyle \} from '\/\*\/utils\/themeColors';/g,
      "import { themeColors } from '@/lib/theme';"
    );
    
    // 替换 useTheme 调用
    content = content.replace(
      /const \{ currentTheme \} = useTheme\(\);/g,
      "const { theme } = useThemeStore();"
    );
    
    // 替换 currentTheme 为 theme
    content = content.replace(/currentTheme/g, 'theme');
    
    // 替换 getThemeStyle(theme) 为 themeColors[theme].text
    content = content.replace(/getThemeStyle\(theme\)/g, 'themeColors[theme].text');
    
    // 替换 getThemeGradientStyle(theme) 为 themeColors[theme].gradient
    content = content.replace(/getThemeGradientStyle\(theme\)/g, 'themeColors[theme].gradient');
    
    // 替换 getThemeBgStyle(theme) 为 themeColors[theme].softBg
    content = content.replace(/getThemeBgStyle\(theme\)/g, 'themeColors[theme].softBg');
    
    fs.writeFileSync(fullPath, content);
    console.log(`✅ Migrated: ${filePath}`);
  } catch (error) {
    console.error(`❌ Error migrating ${filePath}:`, error.message);
  }
}

console.log('🚀 Starting theme migration...\n');

filesToMigrate.forEach(migrateFile);

console.log('\n✅ Theme migration completed!'); 