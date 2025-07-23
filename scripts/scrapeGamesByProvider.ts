import puppeteer from 'puppeteer-extra';
import StealthPlugin from 'puppeteer-extra-plugin-stealth';
import { Page } from 'puppeteer';
import fs from 'fs-extra';
import path from 'path';
import { createObjectCsvWriter } from 'csv-writer';

puppeteer.use(StealthPlugin());

const BASE_URL = 'https://bitcasino.io/games';
const OUTPUT_DIR = path.join('public', 'games-by-provider');

interface Game {
  id: string;
  name: string;
  provider: string;
  image: string;
  url: string;
}

async function scrapeGamesForProvider(page: Page, providerName: string): Promise<Game[]> {
  console.log(`[INFO] Scraping games for provider: ${providerName}`);
  
  const games: Game[] = [];
  let pageNum = 1;
  let hasMorePages = true;
  let noNewGamesCount = 0;
  let lastGameCount = 0;

  while (hasMorePages && noNewGamesCount < 3) {
    console.log(`[INFO] Processing page ${pageNum} for ${providerName}`);
    
    // 导航到游戏页面
    await page.goto(BASE_URL, { waitUntil: 'domcontentloaded', timeout: 60000 });
    
    // 选择厂商筛选
    await selectProviderFromDropdown(page, providerName);
    
    // 等待游戏列表加载
    try {
      await page.waitForSelector('[data-testid="game-list"]', { timeout: 10000 });
    } catch (error) {
      console.log(`[WARNING] Game list not found for ${providerName}, skipping...`);
      break;
    }
    
    // 滚动加载更多游戏
    let scrollAttempts = 0;
    let lastScrollHeight = 0;
    
    while (scrollAttempts < 10) {
      const currentGames = await page.$$eval('[data-testid="game-item"]', items => {
        return items.map(item => {
          const id = item.getAttribute('data-game-id') || '';
          const nameElement = item.querySelector('[data-testid="game-name"]');
          const name = nameElement?.textContent?.trim() || '';
          const imageElement = item.querySelector('img');
          const image = imageElement?.getAttribute('src') || '';
          const linkElement = item.querySelector('a');
          const url = linkElement?.getAttribute('href') || '';
          
          return { id, name, image, url };
        }).filter(game => game.id && game.name);
      });
      
      // 检查是否有新游戏
      if (currentGames.length > lastGameCount) {
        lastGameCount = currentGames.length;
        noNewGamesCount = 0;
      } else {
        noNewGamesCount++;
      }
      
      // 滚动到底部
      const scrollHeight = await page.evaluate(() => document.documentElement.scrollHeight);
      if (scrollHeight === lastScrollHeight) {
        break;
      }
      
      await page.evaluate(() => {
        window.scrollTo(0, document.documentElement.scrollHeight);
      });
      
      await new Promise(resolve => setTimeout(resolve, 1000));
      lastScrollHeight = scrollHeight;
      scrollAttempts++;
    }
    
    // 获取当前页面的所有游戏
    const pageGames = await page.$$eval('[data-testid="game-item"]', items => {
      return items.map(item => {
        const id = item.getAttribute('data-game-id') || '';
        const nameElement = item.querySelector('[data-testid="game-name"]');
        const name = nameElement?.textContent?.trim() || '';
        const imageElement = item.querySelector('img');
        const image = imageElement?.getAttribute('src') || '';
        const linkElement = item.querySelector('a');
        const url = linkElement?.getAttribute('href') || '';
        
        return { id, name, image, url };
      }).filter(game => game.id && game.name);
    });
    
    // 添加厂商信息
    const gamesWithProvider = pageGames.map(game => ({
      ...game,
      provider: providerName
    }));
    
    games.push(...gamesWithProvider);
    
    // 检查是否有分页按钮
    const hasNextPage = await page.$('[data-testid="pagination-next"]') !== null;
    if (!hasNextPage) {
      hasMorePages = false;
    } else {
      pageNum++;
      // 点击下一页
      await page.click('[data-testid="pagination-next"]');
      await new Promise(resolve => setTimeout(resolve, 2000));
    }
  }
  
  // 去重
  const uniqueGames = games.filter((game, index, self) => 
    index === self.findIndex(g => g.id === game.id)
  );
  
  console.log(`[✅] Scraped ${uniqueGames.length} unique games for ${providerName}`);
  return uniqueGames;
}

async function selectProviderFromDropdown(page: Page, providerName: string): Promise<void> {
  // 点击厂商筛选按钮
  const selector = 'button[data-testid="game-list-provider-filter-button"]';
  await page.waitForSelector(selector);
  
  const isExpanded = await page.$eval(selector, btn => btn.getAttribute('aria-expanded') === 'true');
  if (!isExpanded) {
    await page.focus(selector);
    await page.click(selector);
    await page.waitForSelector('[role="listbox"]');
  }
  
  // 查找并点击指定的厂商
  const providerOption = await page.$(`[role="option"] span.text-trunks:has-text("${providerName}")`);
  if (providerOption) {
    await providerOption.click();
    await new Promise(resolve => setTimeout(resolve, 2000));
  } else {
    console.log(`[WARNING] Provider ${providerName} not found in dropdown`);
  }
}

async function main() {
  console.log('[🚀] Starting game scraping by provider...');
  
  const browser = await puppeteer.launch({
    headless: false,
    args: [
      '--no-sandbox',
      '--disable-setuid-sandbox',
      '--disable-gpu',
      '--disable-dev-shm-usage',
    ],
  });
  
  const page = await browser.newPage();
  await page.setUserAgent('Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/122 Safari/537.36');
  
  try {
    // 读取厂商列表
    const providersData = await fs.readFile(path.join('public', 'providers.csv'), 'utf-8');
    const providers = providersData
      .split('\n')
      .filter(line => line.trim() && !line.startsWith('Provider'))
      .map(line => line.trim());
    
    // 创建输出目录
    await fs.ensureDir(OUTPUT_DIR);
    
    // 为每个厂商采集游戏
    for (const provider of providers.slice(0, 3)) { // 先测试前3个厂商
      try {
        const games = await scrapeGamesForProvider(page, provider);
        
        if (games.length > 0) {
          // 保存为JSON文件
          const jsonPath = path.join(OUTPUT_DIR, `${provider.replace(/[^a-zA-Z0-9]/g, '_')}.json`);
          await fs.writeJson(jsonPath, { provider, games }, { spaces: 2 });
          
          // 保存为CSV文件
          const csvPath = path.join(OUTPUT_DIR, `${provider.replace(/[^a-zA-Z0-9]/g, '_')}.csv`);
          const csvWriter = createObjectCsvWriter({
            path: csvPath,
            header: [
              { id: 'id', title: 'ID' },
              { id: 'name', title: 'Name' },
              { id: 'provider', title: 'Provider' },
              { id: 'image', title: 'Image' },
              { id: 'url', title: 'URL' }
            ],
          });
          await csvWriter.writeRecords(games);
          
          console.log(`[✅] Saved ${games.length} games for ${provider}`);
        }
        
        // 添加延迟避免请求过于频繁
        await new Promise(resolve => setTimeout(resolve, 3000));
        
      } catch (error) {
        console.error(`[ERROR] Failed to scrape games for ${provider}:`, error);
      }
    }
    
  } catch (error) {
    console.error('[FATAL]', error);
  } finally {
    await browser.close();
  }
}

main().catch(err => console.error('[FATAL]', err)); 