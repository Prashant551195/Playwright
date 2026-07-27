import { test, expect } from '@playwright/test';

test('Day 1 - basic navigation', async ({ page }) => {
  await page.goto('https://example.com');
  await expect(page).toHaveTitle(/Example Domain/);
});
