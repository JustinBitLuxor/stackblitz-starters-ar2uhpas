// 批量下载所有游戏厂商的游戏封面图到本地
// 用法：node scripts/downloadGameCovers.ts

import fs from 'fs-extra';
import path from 'path';
import axios from 'axios';

const SINGLE_PROVIDER_DIR = path.join('public', 'single-provider-games');
const OUTPUT_DIR = path.join('public', 'games');

// 合法文件名处理：空格和特殊字符替换为下划线
function safeFileName(name: string): string {
  return name.replace(/[^a-zA-Z0-9\u4e00-\u9fa5]+/g, '_');
}

async function downloadImage(url: string, dest: string) {
  try {
    const response = await axios.get(url, { responseType: 'arraybuffer', timeout: 20000 });
    await fs.outputFile(dest, response.data);
    console.log(`[OK] 下载成功: ${dest}`);
  } catch (err) {
    console.log(`[FAIL] 下载失败: ${url} -> ${dest}`);
  }
}

async function main() {
  const files = await fs.readdir(SINGLE_PROVIDER_DIR);
  for (const file of files) {
    if (!file.endsWith('_games.json')) continue;
    const providerName = file.replace('_games.json', '');
    const providerDir = path.join(OUTPUT_DIR, safeFileName(providerName));
    const jsonPath = path.join(SINGLE_PROVIDER_DIR, file);
    let games;
    try {
      games = await fs.readJson(jsonPath);
    } catch {
      console.log(`[WARN] 读取失败: ${jsonPath}`);
      continue;
    }
    if (!Array.isArray(games)) continue;
    for (const game of games) {
      if (!game.cover || !game.name) continue;
      const imgName = safeFileName(game.name) + '.jpg';
      const imgPath = path.join(providerDir, imgName);
      await downloadImage(game.cover, imgPath);
    }
  }
  console.log('全部下载任务完成！');
}

main(); 