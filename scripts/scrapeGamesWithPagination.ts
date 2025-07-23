import puppeteer from 'puppeteer-extra';
import StealthPlugin from 'puppeteer-extra-plugin-stealth';
import { Page } from 'puppeteer';
import fs from 'fs-extra';
import path from 'path';
import { createObjectCsvWriter } from 'csv-writer';

puppeteer.use(StealthPlugin());

const BASE_URL = 'https://bitcasino.io/games';
const OUTPUT_DIR = path.join('public', 'games-with-pagination');

interface Game {
  id: string;
  name: string;
  provider: string;
  image: string;
  url: string;
  pageNumber: number;
}

async function scrapeGamesWithPagination(page: Page, providerName: string): Promise<Game[]> {
  console.log(`[INFO] Scraping games for provider: ${providerName}`);
  
  const games: Game[] = [];
  let currentPage = 1;
  let hasMorePages = true;
  let consecutiveEmptyPages = 0;
  const maxEmptyPages = 3;

  while (hasMorePages && consecutiveEmptyPages < maxEmptyPages) {
    console.log(`[INFO] Processing page ${currentPage} for ${providerName}`);
    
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
    
    // 如果是第一页，滚动加载当前页面的所有游戏
    if (currentPage === 1) {
      await scrollToLoadAllGames(page);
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
    
    // 添加厂商和页码信息
    const gamesWithMetadata = pageGames.map(game => ({
      ...game,
      provider: providerName,
      pageNumber: currentPage
    }));
    
    if (gamesWithMetadata.length > 0) {
      games.push(...gamesWithMetadata);
      consecutiveEmptyPages = 0;
      console.log(`[INFO] Found ${gamesWithMetadata.length} games on page ${currentPage}`);
    } else {
      consecutiveEmptyPages++;
      console.log(`[WARNING] No games found on page ${currentPage}`);
    }
    
    // 检查是否有分页按钮
    const paginationInfo = await checkPagination(page);
    
    if (paginationInfo.hasNextPage && currentPage < paginationInfo.totalPages) {
      currentPage++;
      // 点击下一页
      await page.click('[data-testid="pagination-next"]');
      await new Promise(resolve => setTimeout(resolve, 2000));
    } else {
      hasMorePages = false;
    }
  }
  
  // 去重
  const uniqueGames = games.filter((game, index, self) => 
    index === self.findIndex(g => g.id === game.id)
  );
  
  console.log(`[✅] Scraped ${uniqueGames.length} unique games for ${providerName} across ${currentPage} pages`);
  return uniqueGames;
}

async function scrollToLoadAllGames(page: Page): Promise<void> {
  console.log('[INFO] Scrolling to load all games on current page...');
  
  let lastHeight = 0;
  let scrollAttempts = 0;
  const maxScrollAttempts = 15;
  
  while (scrollAttempts < maxScrollAttempts) {
    // 获取当前高度
    const currentHeight = await page.evaluate(() => document.documentElement.scrollHeight);
    
    // 滚动到底部
    await page.evaluate(() => {
      window.scrollTo(0, document.documentElement.scrollHeight);
    });
    
    // 等待内容加载
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    // 检查是否有新内容加载
    const newHeight = await page.evaluate(() => document.documentElement.scrollHeight);
    
    if (newHeight === lastHeight) {
      // 没有新内容，再尝试一次
      await new Promise(resolve => setTimeout(resolve, 2000));
      const finalHeight = await page.evaluate(() => document.documentElement.scrollHeight);
      if (finalHeight === lastHeight) {
        break;
      }
    }
    
    lastHeight = newHeight;
    scrollAttempts++;
    
    // 检查游戏数量是否还在增加
    const gameCount = await page.$$eval('[data-testid="game-item"]', items => items.length);
    console.log(`[INFO] Current game count: ${gameCount}`);
  }
  
  console.log(`[INFO] Finished scrolling after ${scrollAttempts} attempts`);
}

async function checkPagination(page: Page): Promise<{ hasNextPage: boolean; totalPages: number; currentPage: number }> {
  try {
    const paginationInfo = await page.evaluate(() => {
      const nextButton = document.querySelector('[data-testid="pagination-next"]');
      const currentPageElement = document.querySelector('[data-testid="pagination-current"]');
      const totalPagesElement = document.querySelector('[data-testid="pagination-total"]');
      
      const hasNextPage = nextButton !== null && !nextButton.hasAttribute('disabled');
      const currentPage = currentPageElement ? parseInt(currentPageElement.textContent || '1') : 1;
      const totalPages = totalPagesElement ? parseInt(totalPagesElement.textContent || '1') : 1;
      
      return { hasNextPage, totalPages, currentPage };
    });
    
    return paginationInfo;
  } catch (error) {
    console.log('[WARNING] Could not determine pagination info');
    return { hasNextPage: false, totalPages: 1, currentPage: 1 };
  }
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
  console.log('[🚀] Starting game scraping with pagination...');
  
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
    for (const provider of providers.slice(0, 2)) { // 先测试前2个厂商
      try {
        const games = await scrapeGamesWithPagination(page, provider);
        
        if (games.length > 0) {
          // 保存为JSON文件
          const jsonPath = path.join(OUTPUT_DIR, `${provider.replace(/[^a-zA-Z0-9]/g, '_')}.json`);
          await fs.writeJson(jsonPath, { 
            provider, 
            games,
            summary: {
              totalGames: games.length,
              totalPages: Math.max(...games.map(g => g.pageNumber)),
              scrapedAt: new Date().toISOString()
            }
          }, { spaces: 2 });
          
          // 保存为CSV文件
          const csvPath = path.join(OUTPUT_DIR, `${provider.replace(/[^a-zA-Z0-9]/g, '_')}.csv`);
          const csvWriter = createObjectCsvWriter({
            path: csvPath,
            header: [
              { id: 'id', title: 'ID' },
              { id: 'name', title: 'Name' },
              { id: 'provider', title: 'Provider' },
              { id: 'image', title: 'Image' },
              { id: 'url', title: 'URL' },
              { id: 'pageNumber', title: 'Page' }
            ],
          });
          await csvWriter.writeRecords(games);
          
          console.log(`[✅] Saved ${games.length} games for ${provider}`);
        }
        
        // 添加延迟避免请求过于频繁
        await new Promise(resolve => setTimeout(resolve, 5000));
        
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