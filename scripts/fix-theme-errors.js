const fs = require('fs');
const path = require('path');

// Files that need to be fixed
const filesToFix = [
  'components/auth/OTPForm.tsx',
  'components/auth/PasswordForm.tsx',
  'components/casino/GameFilters.tsx',
  'components/common/BackToTop.tsx',
  'components/common/LoginPromptModal.tsx',
  'components/games/GameCard.tsx',
  'components/games/HorizontalGameSection.tsx',
  'components/games/MasonryGameSection.tsx',
  'components/games/TournamentSection.tsx',
  'components/home/GameCategories.tsx',
  'components/home/GameSectionSlider.tsx',
  'components/home/HomePageClient.tsx',
  'components/home/RecentBigWins.tsx',
  'components/home/SearchBar.tsx',
  'components/layout/BottomNav.tsx',
  'components/layout/Footer.tsx',
  'components/layout/TopNav.tsx',
  'components/promotions/PromoCard.tsx',
  'components/ui/LoadingSpinner.tsx',
  'components/ui/button.tsx',
  'components/ui/progress.tsx',
  'components/vip/VipBenefits.tsx',
  'components/vip/VipDashboard.tsx',
  'components/vip/VipFaq.tsx',
  'components/vip/VipHero.tsx',
  'components/vip/VipIntro.tsx',
  'components/vip/VipJoinCta.tsx',
  'components/vip/VipLevelGrid.tsx',
  'components/vip/VipLoginModal.tsx',
  'components/vip/VipOverview.tsx',
  'components/vip/VipPerksSummary.tsx',
  'components/vip/VipProgress.tsx',
  'components/vip/VipTierCard.tsx',
  'components/vip/VipTierModal.tsx',
  'components/vip/VipTierOverview.tsx',
  'components/vip/VipTiersSection.tsx',
  'app/achievements/page.tsx',
  'app/promotions/[id]/page.tsx',
  'app/promotions/page.tsx',
  'app/vip-club/dashboard/page.tsx',
  'app/vip-club/page.tsx'
];

// Replacement patterns for malformed className attributes
const replacements = [
  // Fix malformed style={getThemeStyle(currentTheme)} in className
  { 
    pattern: /className="([^"]*?)style=\{getThemeStyle\(currentTheme\)\}([^"]*?)"/g,
    replacement: 'className="$1text-purple-600$2"'
  },
  { 
    pattern: /className="([^"]*?)style=\{getThemeBgStyle\(currentTheme, 'bg'\)\}([^"]*?)"/g,
    replacement: 'className="$1bg-gray-100$2"'
  },
  { 
    pattern: /className="([^"]*?)style=\{getThemeBgStyle\(currentTheme, 'primary'\)\}([^"]*?)"/g,
    replacement: 'className="$1bg-purple-600$2"'
  },
  { 
    pattern: /className="([^"]*?)style=\{getThemeBgStyle\(currentTheme, 'secondary'\)\}([^"]*?)"/g,
    replacement: 'className="$1bg-indigo-600$2"'
  },
  { 
    pattern: /className="([^"]*?)style=\{getThemeBgStyle\(currentTheme, 'surface'\)\}([^"]*?)"/g,
    replacement: 'className="$1bg-gray-50$2"'
  },
  { 
    pattern: /className="([^"]*?)style=\{getThemeGradientStyle\(currentTheme\)\}([^"]*?)"/g,
    replacement: 'className="$1from-purple-500 to-purple-600$2"'
  },
  // Fix focus:style patterns
  { 
    pattern: /focus:style=\{getThemeBgStyle\(currentTheme, 'primary'\)\}/g,
    replacement: 'focus:border-purple-500'
  },
  { 
    pattern: /focus:style=\{getThemeBgStyle\(currentTheme, 'bg'\)\}/g,
    replacement: 'focus:border-gray-300'
  },
  // Fix hover:style patterns
  { 
    pattern: /hover:style=\{getThemeStyle\(currentTheme\)\}/g,
    replacement: 'hover:text-purple-700'
  },
  { 
    pattern: /hover:style=\{getThemeBgStyle\(currentTheme, 'bg'\)\}/g,
    replacement: 'hover:bg-gray-50'
  },
  { 
    pattern: /hover:style=\{getThemeBgStyle\(currentTheme, 'primary'\)\}/g,
    replacement: 'hover:bg-purple-700'
  },
  // Fix border patterns
  { 
    pattern: /border-2 style=\{getThemeBgStyle\(currentTheme, 'bg'\)\}/g,
    replacement: 'border-2 border-gray-300'
  },
  { 
    pattern: /border style=\{getThemeBgStyle\(currentTheme, 'bg'\)\}/g,
    replacement: 'border border-gray-300'
  }
];

function fixFile(filePath) {
  const fullPath = path.join(process.cwd(), filePath);
  
  if (!fs.existsSync(fullPath)) {
    console.log(`❌ File not found: ${filePath}`);
    return;
  }

  let content = fs.readFileSync(fullPath, 'utf8');
  let hasChanges = false;

  // Apply all replacements
  replacements.forEach(({ pattern, replacement }) => {
    const newContent = content.replace(pattern, replacement);
    if (newContent !== content) {
      content = newContent;
      hasChanges = true;
    }
  });

  if (hasChanges) {
    fs.writeFileSync(fullPath, content, 'utf8');
    console.log(`✅ Fixed: ${filePath}`);
  } else {
    console.log(`ℹ️  No changes needed: ${filePath}`);
  }
}

// Process all files
console.log('🔧 Fixing theme-related className errors...\n');

filesToFix.forEach(fixFile);

console.log('\n✨ Theme error fixes completed!'); 