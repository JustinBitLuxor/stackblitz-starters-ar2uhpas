import puppeteer from 'puppeteer-extra';
import StealthPlugin from 'puppeteer-extra-plugin-stealth';

puppeteer.use(StealthPlugin());

async function main() {
  console.log('[🚀] Starting test...');
  
  const browser = await puppeteer.launch({
    headless: false,
    args: [
      '--no-sandbox', 
      '--disable-setuid-sandbox',
      '--disable-web-security',
      '--disable-features=VizDisplayCompositor'
    ],
  });
  
  const page = await browser.newPage();
  
  // 设置更长的超时时间
  page.setDefaultTimeout(120000);
  page.setDefaultNavigationTimeout(120000);
  
  // 设置用户代理
  await page.setUserAgent('Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/122.0.0.0 Safari/537.36');
  
  try {
    console.log('[INFO] Going to page...');
    await page.goto('https://bitcasino.io/games', { 
      waitUntil: 'networkidle2',
      timeout: 120000 
    });
    
    console.log('[INFO] Page loaded, waiting for content...');
    await new Promise(resolve => setTimeout(resolve, 10000));
    
    console.log('[INFO] Looking for dropdown button...');
    const button = await page.$('button[data-testid="game-list-provider-filter-button"]');
    
    if (button) {
      console.log('[✅] Found button!');
      
      console.log('[INFO] Clicking button...');
      await button.click();
      
      console.log('[INFO] Waiting for dropdown...');
      await new Promise(resolve => setTimeout(resolve, 5000));
      
      const listbox = await page.$('[role="listbox"]');
      if (listbox) {
        console.log('[✅] Found listbox!');
        
        const options = await page.$$('[role="option"]');
        console.log(`[INFO] Found ${options.length} options`);
        
        if (options.length > 0) {
          const firstOption = await options[0].evaluate(el => el.textContent?.trim());
          console.log(`[INFO] First option: "${firstOption}"`);
          
          // 显示前5个选项
          for (let i = 0; i < Math.min(5, options.length); i++) {
            const text = await options[i].evaluate(el => el.textContent?.trim());
            console.log(`[INFO] Option ${i + 1}: "${text}"`);
          }
        }
      } else {
        console.log('[❌] No listbox found');
        
        // 检查页面上的所有元素
        const allElements = await page.$$eval('*', elements => {
          return elements
            .filter(el => el.getAttribute('role') === 'listbox' || el.classList.contains('dropdown'))
            .map(el => ({
              tagName: el.tagName,
              role: el.getAttribute('role'),
              className: el.className,
              id: el.id
            }));
        });
        
        console.log('[INFO] All elements with role="listbox" or class="dropdown":', allElements);
      }
    } else {
      console.log('[❌] Button not found');
      
      // 检查所有按钮
      const allButtons = await page.$$eval('button', buttons => {
        return buttons.map(btn => ({
          text: btn.textContent?.trim().substring(0, 50),
          'data-testid': btn.getAttribute('data-testid'),
          className: btn.className
        }));
      });
      
      console.log('[INFO] All buttons on page:', allButtons.slice(0, 10));
    }
    
    console.log('[INFO] Test completed');
    
  } catch (error) {
    console.error('[ERROR]', error);
  } finally {
    await browser.close();
  }
}

main(); 