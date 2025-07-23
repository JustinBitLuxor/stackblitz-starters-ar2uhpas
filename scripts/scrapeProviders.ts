import puppeteer from 'puppeteer-extra';
import StealthPlugin from 'puppeteer-extra-plugin-stealth';
import { Page } from 'puppeteer';
import fs from 'fs-extra';
import path from 'path';
import { createObjectCsvWriter } from 'csv-writer';

puppeteer.use(StealthPlugin());

const BASE_URL = 'https://bitcasino.io/games';
const OUTPUT_CSV = path.join('public', 'providers.csv');

async function fetchProviders(page: Page): Promise<string[]> {
  console.log('[INFO] Navigating to games page...');
  await page.goto(BASE_URL, { waitUntil: 'domcontentloaded', timeout: 60000 });

  const selector = 'button[data-testid="game-list-provider-filter-button"]';
  await page.waitForSelector(selector);

  // 检查下拉框是否已展开
  const isExpanded = await page.$eval(selector, btn => btn.getAttribute('aria-expanded') === 'true');
  console.log(`[INFO] Dropdown expanded: ${isExpanded}`);
  
  if (!isExpanded) {
    console.log('[INFO] Clicking dropdown button to expand...');
    await page.focus(selector);
    await page.click(selector);
    // 等待下拉框内容出现
    await page.waitForSelector('[role="listbox"]');
    await page.waitForFunction(() => {
      const el = document.querySelector('[role="listbox"]');
      return el && el.querySelectorAll('[role="option"]').length > 0;
    });
  } else {
    console.log('[INFO] Dropdown is already expanded');
  }

  // 等待一下确保下拉框完全加载
  await new Promise(resolve => setTimeout(resolve, 1000));

  let lastCount = 0;
  let attempts = 0;
  let providers: string[] = [];
  
  while (attempts < 10) {
    // 使用更准确的选择器
    providers = await page.$$eval('[role="option"]', options => {
      return options.map(option => {
        // 查找包含厂商名称的span元素
        const nameSpan = option.querySelector('span.text-trunks, span.text-moon-16, span');
        return nameSpan?.textContent?.trim();
      }).filter((v): v is string => !!v && v.length > 1);
    });
    
    console.log(`[INFO] Found ${providers.length} providers on attempt ${attempts + 1}`);
    
    // 滚动下拉框到底部加载更多
    await page.evaluate(() => {
      const listbox = document.querySelector('[role="listbox"]');
      if (listbox) {
        listbox.scrollTop = listbox.scrollHeight;
      }
    });
    
    await new Promise(resolve => setTimeout(resolve, 500));
    
    if (providers.length === lastCount) {
      console.log('[INFO] No new providers found, stopping...');
      break;
    }
    lastCount = providers.length;
    attempts++;
  }
  
  // 去重 + 过滤非厂商项
  const filteredProviders = [...new Set(providers)].filter(p => 
    /^[\w\s&\.\-]+$/.test(p) && p.length < 30 && p !== 'All Game Providers'
  );
  
  console.log(`[INFO] Final provider count: ${filteredProviders.length}`);
  return filteredProviders;
}

async function main() {
  console.log('[🚀] Launching Puppeteer...');
  const keepOpen = process.argv.includes('--keep-open');
  const browser = await puppeteer.launch({
    headless: false,
    args: [
      '--no-sandbox',
      '--disable-setuid-sandbox',
      '--disable-gpu',
      '--disable-dev-shm-usage',
      '--disable-accelerated-2d-canvas',
      '--no-zygote',
      '--no-first-run',
      '--no-default-browser-check',
      '--disable-background-networking',
      '--disable-background-timer-throttling',
      '--disable-breakpad',
      '--disable-client-side-phishing-detection',
      '--disable-component-update',
      '--disable-default-apps',
      '--disable-domain-reliability',
      '--disable-features=AudioServiceOutOfProcess',
      '--disable-hang-monitor',
      '--disable-ipc-flooding-protection',
      '--disable-popup-blocking',
      '--disable-prompt-on-repost',
      '--disable-renderer-backgrounding',
      '--disable-sync',
      '--force-color-profile=srgb',
      '--metrics-recording-only',
      '--mute-audio',
      '--no-pings',
      '--password-store=basic',
      '--use-mock-keychain',
    ],
  });
  const page = await browser.newPage();
  await page.setUserAgent('Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 Chrome/122 Safari/537.36');

  const providers = await fetchProviders(page);
  console.log(`[✅] Captured ${providers.length} providers`);

  // 写入 CSV
  await fs.ensureDir(path.dirname(OUTPUT_CSV));
  const csvWriter = createObjectCsvWriter({
    path: OUTPUT_CSV,
    header: [{ id: 'provider', title: 'Provider' }],
  });
  await csvWriter.writeRecords(providers.map(p => ({ provider: p })));
  console.log('[🎉 DONE] Exported to public/providers.csv');

  if (!keepOpen) {
    await browser.close();
  } else {
    console.log('[INFO] Browser instance kept open for debugging (--keep-open)');
  }
}

main().catch(err => console.error('[FATAL]', err));
