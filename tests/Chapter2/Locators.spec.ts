import { test, expect } from '@playwright/test';

test('Codegen Tutorial Test Case', async ({ page }) => {
 
    await page.goto('https://www.google.com/');
});