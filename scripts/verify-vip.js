#!/usr/bin/env node

const { execSync } = require('child_process');
const fs = require('fs');
const path = require('path');

console.log('🎯 VIP CLUB 验证脚本');
console.log('====================\n');

// 检查必要文件是否存在
const requiredFiles = [
  'app/vip-club/page.tsx',
  'components/vip/VipHeader.tsx',
  'components/vip/VipProgress.tsx',
  'components/vip/VipBenefits.tsx',
  'components/vip/VipFaq.tsx',
  'data/vip/benefits.ts',
  'data/vip/faq.ts',
  'types/vip.ts'
];

console.log('📁 检查文件结构...');
let allFilesExist = true;

requiredFiles.forEach(file => {
  const exists = fs.existsSync(path.join(process.cwd(), file));
  console.log(`${exists ? '✅' : '❌'} ${file}`);
  if (!exists) allFilesExist = false;
});

if (!allFilesExist) {
  console.log('\n❌ 缺少必要文件，请检查项目结构');
  process.exit(1);
}

console.log('\n✅ 文件结构检查通过');

// 检查数据文件内容
console.log('\n📊 检查数据文件...');

try {
  const benefitsData = require('../data/vip/benefits.ts');
  console.log('✅ benefits.ts 数据完整');
} catch (error) {
  console.log('❌ benefits.ts 数据有问题');
}

try {
  const faqData = require('../data/vip/faq.ts');
  console.log('✅ faq.ts 数据完整');
} catch (error) {
  console.log('❌ faq.ts 数据有问题');
}

// 检查开发服务器
console.log('\n🚀 检查开发服务器...');

try {
  // 检查端口3000是否被占用
  const result = execSync('netstat -an | grep :3000', { encoding: 'utf8' });
  if (result.includes('LISTEN')) {
    console.log('✅ 开发服务器正在运行');
    console.log('🌐 访问 http://localhost:3000/vip-club 进行验证');
  } else {
    console.log('⚠️  开发服务器未运行');
    console.log('💡 运行 npm run dev 启动服务器');
  }
} catch (error) {
  console.log('⚠️  无法检查服务器状态');
  console.log('💡 请手动启动开发服务器');
}

console.log('\n📋 验证清单:');
console.log('1. 访问 http://localhost:3000/vip-club');
console.log('2. 检查页面是否正常加载');
console.log('3. 测试所有交互功能');
console.log('4. 验证响应式设计');
console.log('5. 检查数据是否正确显示');

console.log('\n🎉 验证脚本完成！');
console.log('📖 详细验证指南请查看 docs/VIP_VERIFICATION_GUIDE.md'); 