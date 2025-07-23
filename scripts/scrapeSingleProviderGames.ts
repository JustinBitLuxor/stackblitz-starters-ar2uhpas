import puppeteer from 'puppeteer-extra';
import StealthPlugin from 'puppeteer-extra-plugin-stealth';
import fs from 'fs-extra';
import path from 'path';

puppeteer.use(StealthPlugin());

const BASE_URL = 'https://bitcasino.io/games';
const OUTPUT_DIR = path.join('public', 'single-provider-games');

// 读取providers.csv文件
async function readProviders(): Promise<string[]> {
  try {
    console.log('[DEBUG] 开始读取providers.csv文件...');
    const csvContent = await fs.readFile('public/providers.csv', 'utf-8');
    console.log(`[DEBUG] 文件内容长度: ${csvContent.length}`);
    console.log(`[DEBUG] 文件内容前100字符: ${csvContent.substring(0, 100)}`);
    
    const lines = csvContent.split('\n');
    console.log(`[DEBUG] 分割后行数: ${lines.length}`);
    
    const providers = lines
      .map(line => line.trim())
      .filter(line => line !== '' && line !== 'Provider' && line.length > 0);
    
    console.log(`[DEBUG] 过滤后厂商数量: ${providers.length}`);
    console.log(`[DEBUG] 读取到的厂商列表: ${providers.join(', ')}`);
    
    if (providers.length === 0) {
      console.log('[ERROR] 没有读取到任何有效厂商');
      return [];
    }
    
    return providers;
  } catch (error) {
    console.log('[ERROR] 无法读取providers.csv文件:', error);
    return [];
  }
}

// 选择指定厂商
async function selectProvider(page: any, providerName: string): Promise<boolean> {
  try {
    // 等待下拉框展开
    await page.waitForSelector('[role="option"]', { timeout: 10000 });
    
    // 查找并点击对应的厂商option
    console.log(`[DEBUG] 查找厂商: ${providerName}`);
    
    // 通过文本内容查找
    const providerOption = await page.evaluateHandle((providerName: string) => {
      const options = document.querySelectorAll('[role="option"]');
      for (const option of options) {
        const text = option.textContent?.trim();
        if (text === providerName) {
          return option;
        }
      }
      return null;
    }, providerName);
    
    const optionElement = await providerOption.asElement();
    if (!optionElement) {
      console.log(`[WARN] 未找到厂商: ${providerName}`);
      // 打印所有可用的厂商选项用于调试
      const allOptions = await page.$$eval('[role="option"]', (els: Element[]) => els.map(el => el.textContent?.trim()));
      console.log(`[DEBUG] 所有可用厂商: ${allOptions.join(', ')}`);
      return false;
    }
    
    // 点击找到的厂商option
    console.log(`[DEBUG] 点击厂商: ${providerName}`);
    await optionElement.click();
    
    // 点击空白处关闭下拉框
    console.log('[DEBUG] 点击空白处关闭下拉框...');
    await page.mouse.click(100, 100); // 点击页面左上角空白处
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    // 等待页面加载完成
    console.log(`[INFO] 等待厂商 ${providerName} 的游戏列表加载...`);
    await page.waitForSelector('[data-testid="game-list"]', { timeout: 20000 });
    
    // 等待页面完全稳定，确保所有内容都渲染完成
    console.log(`[INFO] 等待页面完全稳定...`);
    await new Promise(resolve => setTimeout(resolve, 5000)); // 增加到5秒
    
    // 简化页面加载检查，只检查readyState
    try {
      await page.waitForFunction(() => document.readyState === 'complete', { timeout: 5000 });
      console.log('[DEBUG] 页面加载完成');
    } catch (error) {
      console.log('[WARN] 页面加载检查超时，但继续执行');
    }
    
    console.log(`[INFO] 已选择厂商: ${providerName}`);
    return true;
  } catch (error) {
    console.log(`[ERROR] 选择厂商 ${providerName} 失败:`, error);
    return false;
  }
}

// 采集厂商logo（只采集一次）
async function scrapeProviderLogo(page: any, providerName: string): Promise<string> {
  try {
    console.log(`[DEBUG] 开始采集厂商 ${providerName} 的logo...`);
    // 只采集logo的URL，不跳转下载
    const logoElements = await page.$$('img[srcset*="providers/small-icons"]');
    if (logoElements.length === 0) {
      console.log(`[WARN] 厂商 ${providerName} 未找到logo元素`);
      return '';
    }
    const logoInfo = await page.evaluate((el: Element) => {
      const srcset = el.getAttribute('srcset') || '';
      const src = el.getAttribute('src') || '';
      return { srcset, src };
    }, logoElements[0]);
    let providerLogo = '';
    if (logoInfo.srcset) {
      // 取最大dpr的url
      const parts = logoInfo.srcset.split(',').map((s: string) => s.trim());
      let maxUrl = '';
      let maxDpr = 0;
      for (const part of parts) {
        const match = part.match(/^(.*?)(?:\s+(\d+(?:\.\d+)?)[xw])?$/);
        if (match) {
          const url = match[1].trim();
          const dpr = match[2] ? parseFloat(match[2]) : 1;
          if (dpr > maxDpr) {
            maxDpr = dpr;
            maxUrl = url;
          }
        }
      }
      providerLogo = maxUrl;
    }
    if (!providerLogo) {
      providerLogo = logoInfo.src;
    }
    if (providerLogo) {
      console.log(`[INFO] 厂商 ${providerName} logo URL: ${providerLogo}`);
      // 不下载logo，只返回URL
      return providerLogo;
    } else {
      console.log(`[WARN] 厂商 ${providerName} 未采集到logo`);
      return '';
    }
  } catch (error) {
    console.log(`[ERROR] 采集厂商 ${providerName} logo失败:`, error);
    return '';
  }
}

// 采集单个厂商的所有游戏
async function scrapeProviderGames(page: any, providerName: string): Promise<GameInfo[]> {
  console.log(`[INFO] 开始采集厂商: ${providerName}`);
  let hasPagination = false;
  try {
    await page.waitForSelector('nav[aria-label="pagination"]', { timeout: 5000 });
    hasPagination = true;
  } catch {
    hasPagination = false;
  }
  if (hasPagination) {
    const pageNumbers = await page.$$eval(
      'nav[aria-label="pagination"] a[aria-label^="page"]',
      (els: Element[]) => els.map(el => Number(el.textContent?.trim())).filter(Boolean)
    );
    const maxPage = pageNumbers.length > 0 ? Math.max(...pageNumbers) : 1;
    console.log(`[INFO] 厂商 ${providerName} 共${maxPage}页`);
    const allGames: GameInfo[] = [];
    for (let pageNum = 1; pageNum <= maxPage; pageNum++) {
      await page.waitForSelector('[data-testid="game-list"]', { timeout: 20000 });
      await new Promise(resolve => setTimeout(resolve, 1000));
      // 统计当前页游戏数量
      const gameCount = await page.$$eval('div[data-testid="game-list"] > div', (items: Element[]) => items.length);
      console.log(`[INFO] 第${pageNum}页共有${gameCount}个游戏`);
      if (gameCount === 0) {
        // 检查是否跳出厂商列表（如页面跳转到其它页面）
        const url = page.url();
        if (!url.includes('/games')) {
          console.log('[WARN] 页面已跳出厂商列表，自动回到主列表页...');
          await page.goto(BASE_URL, { waitUntil: 'domcontentloaded', timeout: 60000 });
          await page.waitForSelector('button[data-testid="game-list-provider-filter-button"]', { visible: true, timeout: 30000 });
          await page.waitForSelector('[data-testid="game-list"]', { timeout: 30000 });
          await new Promise(resolve => setTimeout(resolve, 1000));
          return [];
        }
        console.log(`[WARN] 第${pageNum}页没有找到任何游戏`);
        continue;
      }
      const games: GameInfo[] = await page.$$eval('div[data-testid="game-list"] > div', (cards: Element[], pageNumEval: number) => {
        return cards.map(card => {
          const img = card.querySelector('a img[alt]');
          const name = img?.getAttribute('alt') || '';
          let cover = '';
          if (img) {
            const srcset = img.getAttribute('srcset');
            if (srcset) {
              // 取最大dpr的url
              const parts = srcset.split(',').map(s => s.trim());
              let maxUrl = '';
              let maxDpr = 0;
              for (const part of parts) {
                const match = part.match(/^(.*?)(?:\s+(\d+(?:\.\d+)?)[xw])?$/);
                if (match) {
                  const url = match[1].trim();
                  const dpr = match[2] ? parseFloat(match[2]) : 1;
                  if (dpr > maxDpr) {
                    maxDpr = dpr;
                    maxUrl = url;
                  }
                }
              }
              cover = maxUrl;
            }
            if (!cover) cover = img.getAttribute('src') || '';
          }
          return { name, cover, page: pageNumEval };
        });
      }, pageNum);
      allGames.push(...games);
      if (games.length === 0) {
        console.log(`[WARN] 厂商 ${providerName} 第${pageNum}页未采集到任何游戏`);
      } else {
        console.log(`[INFO] 厂商 ${providerName} 第${pageNum}页成功采集${games.length}个游戏`);
        console.log('[DEBUG] 游戏示例:', games.slice(0, 3));
      }
      if (pageNum < maxPage) {
        console.log(`[INFO] 切换到第${pageNum + 1}页...`);
        const pageBtnSelector = `nav[aria-label="pagination"] a[aria-label="page ${pageNum + 1}"]`;
        await Promise.all([
          page.waitForNavigation({ waitUntil: 'networkidle2' }),
          page.click(pageBtnSelector)
        ]);
        await new Promise(resolve => setTimeout(resolve, 1500));
      }
    }
    console.log(`[INFO] 厂商 ${providerName} 总共采集到${allGames.length}个游戏`);
    return allGames;
  } else {
    console.log(`[INFO] 厂商 ${providerName} 无分页，直接采集`);
    const gameCount = await page.$$eval('div[data-testid="game-list"] > div', (items: Element[]) => items.length);
    console.log(`[INFO] 当前页共有${gameCount}个游戏`);
    if (gameCount === 0) {
      const url = page.url();
      if (!url.includes('/games')) {
        console.log('[WARN] 页面已跳出厂商列表，自动回到主列表页...');
        await page.goto(BASE_URL, { waitUntil: 'domcontentloaded', timeout: 60000 });
        await page.waitForSelector('button[data-testid="game-list-provider-filter-button"]', { visible: true, timeout: 30000 });
        await page.waitForSelector('[data-testid="game-list"]', { timeout: 30000 });
        await new Promise(resolve => setTimeout(resolve, 1000));
        return [];
      }
      console.log(`[WARN] 当前页没有找到任何游戏`);
      return [];
    }
    const games: GameInfo[] = await page.$$eval('div[data-testid="game-list"] > div', (cards: Element[]) => {
      return cards.map(card => {
        const img = card.querySelector('a img[alt]');
        const name = img?.getAttribute('alt') || '';
        let cover = '';
        if (img) {
          const srcset = img.getAttribute('srcset');
          if (srcset) {
            // 取最大dpr的url
            const parts = srcset.split(',').map(s => s.trim());
            let maxUrl = '';
            let maxDpr = 0;
            for (const part of parts) {
              const match = part.match(/^(.*?)(?:\s+(\d+(?:\.\d+)?)[xw])?$/);
              if (match) {
                const url = match[1].trim();
                const dpr = match[2] ? parseFloat(match[2]) : 1;
                if (dpr > maxDpr) {
                  maxDpr = dpr;
                  maxUrl = url;
                }
              }
            }
            cover = maxUrl;
          }
          if (!cover) cover = img.getAttribute('src') || '';
        }
        return { name, cover, page: 1 };
      });
    });
    if (games.length === 0) {
      console.log(`[WARN] 厂商 ${providerName} 未采集到任何游戏`);
    } else {
      console.log(`[INFO] 厂商 ${providerName} 成功采集${games.length}个游戏`);
      console.log('[DEBUG] 游戏示例:', games.slice(0, 3));
    }
    return games;
  }
}

interface GameInfo {
  name: string;
  cover: string;
  page: number;
}

async function openProviderDropdown(page: any): Promise<void> {
  await page.waitForSelector('button[data-testid="game-list-provider-filter-button"]', { visible: true, timeout: 30000 });
  const button = await page.$('button[data-testid="game-list-provider-filter-button"]');
  if (!button) throw new Error('Provider dropdown button not found');

  let opened = false;
  for (let i = 0; i < 5; i++) {
    console.log(`[DEBUG] 尝试第${i + 1}次点击下拉框...`);
    
    // 点击前截图
    await page.screenshot({ path: `${path.join(OUTPUT_DIR, `dropdown-before-click-${i}`)}.png`, fullPage: true });
    
    // 检查是否有遮罩、弹窗等阻止下拉框展开
    const hasOverlay = await page.evaluate(() => {
      const overlays = document.querySelectorAll('.modal, .overlay, .popup, [style*="z-index: 999"], [style*="position: fixed"]');
      return overlays.length > 0;
    });
    if (hasOverlay) {
      console.log('[WARN] 检测到可能有遮罩或弹窗，尝试关闭...');
      // 尝试按ESC键关闭可能的弹窗
      await page.keyboard.press('Escape');
      await new Promise(resolve => setTimeout(resolve, 1000));
    }
    
    const box = await button.boundingBox();
    if (box) {
      // 鼠标慢速移动、悬停
      await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2, { steps: 10 });
      await new Promise(resolve => setTimeout(resolve, 500));
      
      // 滚动到按钮位置
      await page.evaluate(() => {
        const el = document.querySelector('button[data-testid="game-list-provider-filter-button"]');
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      });
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // 聚焦按钮
      await button.focus();
      await new Promise(resolve => setTimeout(resolve, 500));
    }
    
    // 尝试多种点击方式
    console.log('[DEBUG] 尝试普通点击...');
    await button.click({ delay: 100 });
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    // 检查下拉框是否展开
    const listboxCount = await page.$$eval('[role="listbox"]', (els: Element[]) => els.length);
    const optionCount = await page.$$eval('[role="option"]', (els: Element[]) => els.length);
    console.log(`[DEBUG] 尝试第${i + 1}次点击后: listbox数量=${listboxCount}, option数量=${optionCount}`);
    
    if (optionCount > 0) {
      console.log('[INFO] 下拉框成功展开！');
      opened = true;
      break;
    }
    
    // 如果普通点击失败，尝试原生click
    console.log('[DEBUG] 尝试原生click...');
    await page.evaluate(() => {
      const button = document.querySelector('button[data-testid="game-list-provider-filter-button"]');
      if (button) {
        (button as HTMLElement).click();
      }
    });
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    // 再次检查
    const listboxCount2 = await page.$$eval('[role="listbox"]', (els: Element[]) => els.length);
    const optionCount2 = await page.$$eval('[role="option"]', (els: Element[]) => els.length);
    console.log(`[DEBUG] 原生click后: listbox数量=${listboxCount2}, option数量=${optionCount2}`);
    
    if (optionCount2 > 0) {
      console.log('[INFO] 原生click成功展开下拉框！');
      opened = true;
      break;
    }
    
    // 点击后截图
    await page.screenshot({ path: `${path.join(OUTPUT_DIR, `dropdown-after-click-${i}`)}.png`, fullPage: true });
    
    // 检查页面是否有变化
    const pageContent = await page.content();
    if (pageContent.includes('captcha') || pageContent.includes('robot') || pageContent.includes('verify')) {
      console.log('[WARN] 检测到可能的反爬虫验证页面！');
    }
    
    await new Promise(resolve => setTimeout(resolve, 1000));
  }

  if (!opened) {
    console.log('[ERROR] 所有点击方式都失败，下拉框未展开');
    const failPath = `${path.join(OUTPUT_DIR, 'provider-listbox-not-found')}.png` as `${string}.png`;
    await page.screenshot({ path: failPath, fullPage: true });
    throw new Error('Failed to open provider dropdown after multiple attempts');
  }
}

async function main(): Promise<void> {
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
  await fs.ensureDir(OUTPUT_DIR);

  try {
    // 1. 读取所有厂商列表
    const providers = await readProviders();
    if (providers.length === 0) {
      throw new Error('无法读取厂商列表');
    }
    console.log(`[INFO] 共读取到${providers.length}个厂商`);
    
    // 2. 循环处理每个厂商
    for (let i = 0; i < providers.length; i++) {
      const providerName = providers[i];
      console.log(`\n[INFO] 处理厂商 ${i + 1}/${providers.length}: ${providerName}`);
      
      try {
        // 重新导航到主页
        console.log('[INFO] 导航到游戏页面...');
        await page.goto(BASE_URL, { waitUntil: 'domcontentloaded', timeout: 60000 });
        
        // 快速检查页面是否已经准备好
        console.log('[INFO] 检查页面状态...');
        try {
          // 快速等待关键元素，如果很快出现就继续
          await page.waitForSelector('button[data-testid="game-list-provider-filter-button"]', { visible: true, timeout: 5000 });
          await page.waitForSelector('[data-testid="game-list"]', { timeout: 5000 });
          console.log('[INFO] 页面元素已就绪，继续执行');
        } catch (error) {
          // 如果快速检查失败，再等待更长时间
          console.log('[INFO] 快速检查失败，等待页面完全加载...');
          await page.waitForSelector('button[data-testid="game-list-provider-filter-button"]', { visible: true, timeout: 30000 });
          await page.waitForSelector('[data-testid="game-list"]', { timeout: 30000 });
        }
        
        // 短暂等待确保页面稳定
        await new Promise(resolve => setTimeout(resolve, 1000));
        
        // 打开下拉框
        console.log('[INFO] 打开下拉框...');
        await openProviderDropdown(page);
        await page.waitForSelector('[role="option"]', { timeout: 10000 });
        await new Promise(resolve => setTimeout(resolve, 1000));
        
        // 选择厂商
        const selected = await selectProvider(page, providerName);
        if (!selected) {
          console.log(`[WARN] 跳过厂商: ${providerName}`);
          continue;
        }
        
        // 采集厂商logo（只采集一次）
        await scrapeProviderLogo(page, providerName);
        
        // 采集该厂商的所有游戏
        const games = await scrapeProviderGames(page, providerName);
        
        // 保存该厂商的游戏数据
        if (games.length > 0) {
          await fs.writeJson(path.join(OUTPUT_DIR, `${providerName.replace(/[^a-zA-Z0-9]/g, '_')}_games.json`), games, { spaces: 2 });
          console.log(`[DONE] 厂商 ${providerName} 共采集${games.length}个游戏，数据已保存`);
        } else {
          console.log(`[WARN] 厂商 ${providerName} 未采集到任何游戏`);
        }
        
        // 等待一下再处理下一个厂商
        await new Promise(resolve => setTimeout(resolve, 2000));
        
      } catch (error) {
        console.log(`[ERROR] 处理厂商 ${providerName} 时出错:`, error);
        // 继续处理下一个厂商
        continue;
      }
    }
    
    console.log('\n[DONE] 所有厂商处理完成！');
    
  } catch (e) {
    console.error('[ERROR]', e);
  } finally {
    await browser.close();
  }
}

main(); 