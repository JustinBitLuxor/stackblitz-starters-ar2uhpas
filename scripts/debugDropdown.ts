import puppeteer from 'puppeteer-extra';
import StealthPlugin from 'puppeteer-extra-plugin-stealth';
import { Page } from 'puppeteer';

puppeteer.use(StealthPlugin());

const BASE_URL = 'https://bitcasino.io/games';

async function debugDropdown(page: Page): Promise<void> {
  console.log('[INFO] Navigating to games page...');
  await page.goto(BASE_URL, { waitUntil: 'domcontentloaded', timeout: 60000 });

  console.log('[INFO] Waiting for page to load...');
  await new Promise(resolve => setTimeout(resolve, 3000));

  // 查找并点击下拉框按钮
  const selector = 'button[data-testid="game-list-provider-filter-button"]';
  await page.waitForSelector(selector);
  
  console.log('[INFO] Found dropdown button, clicking...');
  await page.click(selector);
  
  // 等待下拉框出现
  await new Promise(resolve => setTimeout(resolve, 2000));
  
  // 检查下拉框是否存在
  const listbox = await page.$('[role="listbox"]');
  if (listbox) {
    console.log('[✅] Found listbox');
    
    // 获取所有选项
    const options = await page.$$eval('[role="option"]', opts => {
      return opts.map((opt, index) => {
        const text = opt.textContent?.trim();
        const html = opt.innerHTML.substring(0, 100);
        const dataValue = opt.getAttribute('data-value');
        const className = opt.className;
        
        return {
          index,
          text,
          dataValue,
          className,
          html
        };
      });
    });
    
    console.log(`[INFO] Found ${options.length} options in dropdown`);
    console.log('[INFO] First 10 options:');
    options.slice(0, 10).forEach((opt, index) => {
      console.log(`  ${index + 1}. Text: "${opt.text}" | Data-value: "${opt.dataValue}" | Class: "${opt.className}"`);
    });
    
    // 检查是否有滚动
    const listboxScrollHeight = await page.evaluate(() => {
      const lb = document.querySelector('[role="listbox"]');
      return lb ? lb.scrollHeight : 0;
    });
    
    const listboxClientHeight = await page.evaluate(() => {
      const lb = document.querySelector('[role="listbox"]');
      return lb ? lb.clientHeight : 0;
    });
    
    console.log(`[INFO] Listbox scroll height: ${listboxScrollHeight}, client height: ${listboxClientHeight}`);
    
    if (listboxScrollHeight > listboxClientHeight) {
      console.log('[INFO] Listbox has scroll, attempting to scroll to load more...');
      
      // 滚动到底部
      await page.evaluate(() => {
        const lb = document.querySelector('[role="listbox"]');
        if (lb) {
          lb.scrollTop = lb.scrollHeight;
        }
      });
      
      await new Promise(resolve => setTimeout(resolve, 2000));
      
      // 再次获取选项
      const optionsAfterScroll = await page.$$eval('[role="option"]', opts => {
        return opts.map((opt, index) => {
          const text = opt.textContent?.trim();
          return { index, text };
        });
      });
      
      console.log(`[INFO] After scroll: Found ${optionsAfterScroll.length} options`);
      console.log('[INFO] Last 10 options:');
      optionsAfterScroll.slice(-10).forEach((opt, index) => {
        console.log(`  ${optionsAfterScroll.length - 10 + index + 1}. "${opt.text}"`);
      });
    }
    
  } else {
    console.log('[❌] No listbox found');
    
    // 检查是否有其他下拉框元素
    const possibleDropdowns = await page.$$eval('*', elements => {
      return elements
        .filter(el => el.getAttribute('role') === 'listbox' || el.classList.contains('dropdown'))
        .map(el => ({
          tagName: el.tagName,
          role: el.getAttribute('role'),
          className: el.className,
          id: el.id
        }));
    });
    
    console.log('[INFO] Other possible dropdown elements:', possibleDropdowns);
  }
  
  // 截图
  await page.screenshot({ path: 'debug-dropdown.png', fullPage: true });
  console.log('[INFO] Screenshot saved as debug-dropdown.png');
}

async function main() {
  console.log('[🚀] Starting dropdown debug...');
  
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
    await debugDropdown(page);
    console.log('[INFO] Debug completed. Browser will stay open for manual inspection.');
    console.log('[INFO] Press Ctrl+C to close the browser.');
    
    // 保持浏览器打开
    await new Promise(() => {}); // 无限等待
    
  } catch (error) {
    console.error('[FATAL]', error);
  }
}

main().catch(err => console.error('[FATAL]', err)); 