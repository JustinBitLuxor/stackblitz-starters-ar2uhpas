const fs = require('fs');
const path = require('path');

// 自动检测使用主题色的文件
function findThemeFiles(dir, extensions = ['.tsx', '.ts', '.jsx', '.js']) {
  const files = [];
  
  function scanDirectory(currentDir) {
    const items = fs.readdirSync(currentDir);
    
    for (const item of items) {
      const fullPath = path.join(currentDir, item);
      const stat = fs.statSync(fullPath);
      
      if (stat.isDirectory()) {
        // 跳过 node_modules, .git, .next 等目录
        if (!['node_modules', '.git', '.next', 'dist', 'build'].includes(item)) {
          scanDirectory(fullPath);
        }
      } else if (extensions.includes(path.extname(item))) {
        files.push(fullPath);
      }
    }
  }
  
  scanDirectory(dir);
  return files;
}

// 检查文件是否包含主题色
function hasThemeColors(content) {
  const themePatterns = [
    /purple-\d+/,
    /from-purple/,
    /to-purple/,
    /bg-purple/,
    /text-purple/,
    /border-purple/,
    /hover:.*purple/,
    /focus:.*purple/,
    /accent-purple/
  ];
  
  return themePatterns.some(pattern => pattern.test(content));
}

// 主函数
function detectThemeFiles() {
  const projectRoot = process.cwd();
  const allFiles = findThemeFiles(projectRoot);
  const themeFiles = [];
  
  console.log('🔍 扫描项目文件...');
  
  for (const file of allFiles) {
    try {
      const content = fs.readFileSync(file, 'utf8');
      if (hasThemeColors(content)) {
        const relativePath = path.relative(projectRoot, file);
        themeFiles.push(relativePath);
        console.log(`✅ 发现主题色文件: ${relativePath}`);
      }
    } catch (error) {
      console.log(`❌ 读取文件失败: ${file}`, error.message);
    }
  }
  
  console.log(`\n📊 统计结果:`);
  console.log(`- 总文件数: ${allFiles.length}`);
  console.log(`- 包含主题色文件: ${themeFiles.length}`);
  
  console.log('\n📝 需要更新的文件列表:');
  themeFiles.forEach(file => {
    console.log(`  - ${file}`);
  });
  
  // 生成更新脚本
  const scriptContent = `// 自动生成的批量更新脚本
const fs = require('fs');
const path = require('path');

// 主题色替换规则
const themeReplacements = [
  // 文本颜色
  { from: 'style={getThemeStyle(currentTheme)}', to: 'style={getThemeStyle(currentTheme)}' },
  { from: 'style={getThemeStyle(currentTheme)}', to: 'style={getThemeStyle(currentTheme)}' },
  { from: 'style={getThemeStyle(currentTheme)}', to: 'style={getThemeStyle(currentTheme)}' },
  
  // 背景颜色
  { from: 'style={getThemeBgStyle(currentTheme, 'primary')}', to: 'style={getThemeBgStyle(currentTheme, \\'primary\\')}' },
  { from: 'style={getThemeBgStyle(currentTheme, 'primary')}', to: 'style={getThemeBgStyle(currentTheme, \\'primary\\')}' },
  { from: 'style={getThemeBgStyle(currentTheme, 'primary')}', to: 'style={getThemeBgStyle(currentTheme, \\'primary\\')}' },
  { from: 'style={getThemeBgStyle(currentTheme, 'bg')}', to: 'style={getThemeBgStyle(currentTheme, \\'bg\\')}' },
  { from: 'style={getThemeBgStyle(currentTheme, 'bg')}', to: 'style={getThemeBgStyle(currentTheme, \\'bg\\')}' },
  { from: 'style={getThemeBgStyle(currentTheme, 'bg')}', to: 'style={getThemeBgStyle(currentTheme, \\'bg\\')}' },
  
  // 边框颜色
  { from: 'style={getThemeBgStyle(currentTheme, 'bg')}', to: 'style={getThemeBgStyle(currentTheme, \\'bg\\')}' },
  { from: 'style={getThemeBgStyle(currentTheme, 'bg')}', to: 'style={getThemeBgStyle(currentTheme, \\'bg\\')}' },
  { from: 'style={getThemeBgStyle(currentTheme, 'bg')}', to: 'style={getThemeBgStyle(currentTheme, \\'bg\\')}' },
  { from: 'style={getThemeBgStyle(currentTheme, 'primary')}', to: 'style={getThemeBgStyle(currentTheme, \\'primary\\')}' },
  { from: 'style={getThemeBgStyle(currentTheme, 'primary')}', to: 'style={getThemeBgStyle(currentTheme, \\'primary\\')}' },
  
  // 渐变
  { from: 'style={getThemeGradientStyle(currentTheme)}', to: 'style={getThemeGradientStyle(currentTheme)}' },
  { from: 'style={getThemeGradientStyle(currentTheme)}', to: 'style={getThemeGradientStyle(currentTheme)}' },
  { from: 'style={getThemeGradientStyle(currentTheme)}', to: 'style={getThemeGradientStyle(currentTheme)}' },
  { from: 'style={getThemeGradientStyle(currentTheme)}', to: 'style={getThemeGradientStyle(currentTheme)}' },
  { from: 'style={getThemeGradientStyle(currentTheme)}', to: 'style={getThemeGradientStyle(currentTheme)}' },
  { from: 'style={getThemeGradientStyle(currentTheme)}', to: 'style={getThemeGradientStyle(currentTheme)}' },
  { from: 'style={getThemeBgStyle(currentTheme, 'bg')}', to: 'style={getThemeBgStyle(currentTheme, \\'bg\\')}' },
  { from: 'style={getThemeBgStyle(currentTheme, 'bg')}', to: 'style={getThemeBgStyle(currentTheme, \\'bg\\')}' },
  { from: 'style={{ ...getThemeBgStyle(currentTheme, 'bg'), opacity: 0.3 }}', to: 'style={{ ...getThemeBgStyle(currentTheme, \\'bg\\'), opacity: 0.3 }}' },
  { from: 'style={{ ...getThemeBgStyle(currentTheme, 'bg'), opacity: 0.5 }}', to: 'style={{ ...getThemeBgStyle(currentTheme, \\'bg\\'), opacity: 0.5 }}' },
  { from: 'style={{ ...getThemeBgStyle(currentTheme, 'bg'), opacity: 0.5 }}', to: 'style={{ ...getThemeBgStyle(currentTheme, \\'bg\\'), opacity: 0.5 }}' },
  
  // hover 状态
  { from: 'hover:style={getThemeStyle(currentTheme)}', to: '' },
  { from: 'hover:style={getThemeBgStyle(currentTheme, 'bg')}', to: 'hover:bg-gray-50' },
  { from: 'hover:style={getThemeBgStyle(currentTheme, 'bg')}', to: 'hover:bg-gray-100' },
  { from: '', to: '' },
  { from: '', to: '' },
  { from: 'hover:style={getThemeBgStyle(currentTheme, 'primary')}', to: '' },
  { from: 'hover:style={getThemeBgStyle(currentTheme, 'primary')}', to: 'hover:bg-gray-600' },
  
  // focus 状态
  { from: 'focus:style={getThemeBgStyle(currentTheme, 'primary')}', to: '' },
  { from: '', to: '' },
  
  // 其他
  { from: '', to: '' },
  { from: '', to: '' },
  { from: '', to: '' },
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
${themeFiles.map(file => `  '${file}',`).join('\n')}
];

function updateFile(filePath) {
  try {
    const fullPath = path.join(process.cwd(), filePath);
    if (!fs.existsSync(fullPath)) {
      console.log(\`❌ 文件不存在: \${filePath}\`);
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
        const lastImportEnd = content.indexOf('\\n', importIndex) + 1;
        content = content.slice(0, lastImportEnd) + importsToAdd.join('\\n') + '\\n' + content.slice(lastImportEnd);
        hasChanges = true;
      }

      // 添加 hook 调用
      const componentMatch = content.match(/(const\\s+\\w+\\s*[:=]\\s*React\\.forwardRef|function\\s+\\w+\\s*\\(|const\\s+\\w+\\s*[:=]\\s*\\([^)]*\\)\\s*=>\\s*{)/);
      if (componentMatch) {
        const hookIndex = content.indexOf('{', componentMatch.index) + 1;
        const nextLineIndex = content.indexOf('\\n', hookIndex) + 1;
        content = content.slice(0, nextLineIndex) + '  ' + hookToAdd + '\\n' + content.slice(nextLineIndex);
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
      console.log(\`✅ 已更新: \${filePath}\`);
    } else {
      console.log(\`⏭️  无需更新: \${filePath}\`);
    }
  } catch (error) {
    console.log(\`❌ 更新失败 \${filePath}: \${error.message}\`);
  }
}

console.log('🚀 开始批量更新主题色...\\n');

filesToUpdate.forEach(file => {
  updateFile(file);
});

console.log('\\n✨ 批量更新完成！');
console.log('\\n📝 注意事项:');
console.log('1. 请检查更新后的文件，确保语法正确');
console.log('2. 可能需要手动调整一些复杂的样式组合');
console.log('3. 建议运行测试确保功能正常');
`;

  fs.writeFileSync('scripts/auto-generated-update.js', scriptContent);
  console.log('\n📄 已生成自动更新脚本: scripts/auto-generated-update.js');
  console.log('💡 运行命令: node scripts/auto-generated-update.js');
}

// 运行检测
detectThemeFiles(); 