import { test, expect } from '@playwright/test';

test('Screenshot Test Case', async ({ page }) => {

  await page.goto('https://www.youtube.com/@testerstalk');

  //Element Screenshot
    await page.locator('#page-header-container').screenshot({path: './Screenshots/element_screenshot.png'});

  //Page Screenshot
                    
  await page.screenshot({path: './Screenshots/page_screenshot.png'});
  
  //Full Page Screenshot

  await page.screenshot({path: './Screenshots/fullpage_screenshot.png', fullPage: true});
});
