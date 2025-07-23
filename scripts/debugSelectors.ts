import puppeteer from 'puppeteer-extra';
import StealthPlugin from 'puppeteer-extra-plugin-stealth';
import { Page } from 'puppeteer';

puppeteer.use(StealthPlugin());

const BASE_URL = 'https://bitcasino.io/games';

async function debugSelectors(page: Page): Promise<void> {
  console.log('[INFO] Navigating to games page...');
  await page.goto(BASE_URL, { waitUntil: 'domcontentloaded', timeout: 60000 });

  console.log('[INFO] Waiting for page to load...');
  await new Promise(resolve => setTimeout(resolve, 3000));

  // 检查所有可能的厂商筛选按钮选择器
  const possibleSelectors = [
    'button[data-testid="game-list-provider-filter-button"]',
    'button[data-testid="provider-filter-button"]',
    'button[data-testid="filter-provider"]',
    'button[aria-haspopup="listbox"]',
    'button[role="combobox"]',
    '.provider-filter button',
    '.filter-provider button',
    '[data-testid*="provider"]',
    '[data-testid*="filter"]'
  ];

  console.log('[INFO] Checking for provider filter buttons...');
  for (const selector of possibleSelectors) {
    try {
      const element = await page.$(selector);
      if (element) {
        console.log(`[✅] Found element with selector: ${selector}`);
        
        // 获取元素的详细信息
        const elementInfo = await page.evaluate((sel) => {
          const el = document.querySelector(sel);
          if (el) {
            return {
              tagName: el.tagName,
              className: el.className,
              id: el.id,
              'data-testid': el.getAttribute('data-testid'),
              'aria-expanded': el.getAttribute('aria-expanded'),
              'aria-haspopup': el.getAttribute('aria-haspopup'),
              textContent: el.textContent?.trim().substring(0, 50),
              innerHTML: el.innerHTML.substring(0, 100)
            };
          }
          return null;
        }, selector);
        
        console.log('[INFO] Element details:', elementInfo);
      } else {
        console.log(`[❌] No element found with selector: ${selector}`);
      }
    } catch (error) {
      console.log(`[ERROR] Error checking selector ${selector}:`, error.message);
    }
  }

  // 检查页面上的所有按钮
  console.log('[INFO] Checking all buttons on page...');
  const allButtons = await page.$$eval('button', buttons => {
    return buttons.map(btn => ({
      text: btn.textContent?.trim().substring(0, 30),
      'data-testid': btn.getAttribute('data-testid'),
      className: btn.className,
      'aria-expanded': btn.getAttribute('aria-expanded'),
      'aria-haspopup': btn.getAttribute('aria-haspopup')
    }));
  });

  console.log('[INFO] All buttons found:');
  allButtons.forEach((btn, index) => {
    console.log(`  ${index + 1}. ${JSON.stringify(btn)}`);
  });

  // 尝试点击第一个可能的筛选按钮
  console.log('[INFO] Attempting to click provider filter button...');
  const targetSelector = 'button[data-testid="game-list-provider-filter-button"]';
  const button = await page.$(targetSelector);
  
  if (button) {
    console.log('[INFO] Found button, attempting to click...');
    
    // 检查按钮是否可见和可点击
    const isVisible = await button.isVisible();
    const isEnabled = await button.isEnabled();
    console.log(`[INFO] Button visible: ${isVisible}, enabled: ${isEnabled}`);
    
    if (isVisible && isEnabled) {
      try {
        await button.click();
        console.log('[✅] Button clicked successfully');
        
        // 等待下拉框出现
        await new Promise(resolve => setTimeout(resolve, 2000));
        
        // 检查是否有下拉框出现
        const listbox = await page.$('[role="listbox"]');
        if (listbox) {
          console.log('[✅] Dropdown listbox found after click');
          
          // 获取下拉框中的选项
          const options = await page.$$eval('[role="option"]', opts => {
            return opts.map(opt => ({
              text: opt.textContent?.trim(),
              'data-value': opt.getAttribute('data-value')
            }));
          });
          
          console.log('[INFO] Dropdown options:', options.slice(0, 10)); // 只显示前10个
        } else {
          console.log('[❌] No dropdown listbox found after click');
        }
      } catch (error) {
        console.log('[ERROR] Failed to click button:', error.message);
      }
    } else {
      console.log('[❌] Button is not visible or not enabled');
    }
  } else {
    console.log('[❌] Target button not found');
  }

  // 截图保存当前页面状态
  await page.screenshot({ path: 'debug-page.png', fullPage: true });
  console.log('[INFO] Screenshot saved as debug-page.png');
}

async function main() {
  console.log('[🚀] Starting debug session...');
  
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
    await debugSelectors(page);
    console.log('[INFO] Debug completed. Browser will stay open for manual inspection.');
    console.log('[INFO] Press Ctrl+C to close the browser.');
    
    // 保持浏览器打开
    await new Promise(() => {}); // 无限等待
    
  } catch (error) {
    console.error('[FATAL]', error);
  }
}

main().catch(err => console.error('[FATAL]', err)); 