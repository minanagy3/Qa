import { test, expect } from '@playwright/test';

test.describe('Example Tests', () => {
  test('should load homepage', async ({ page }) => {
    await page.goto('https://example.com');
    await expect(page).toHaveTitle(/Example Domain/);
  });

  test('should have correct heading', async ({ page }) => {
    await page.goto('https://example.com');
    const heading = page.locator('h1');
    await expect(heading).toContainText('Example Domain');
  });
});

